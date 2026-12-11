import { bindings } from "./live-catalog";
export type Member = {
  id: string;
  name: string;
  login: string;
  role: "admin" | "customer";
  temporary_until: number | null;
};
export class FormError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
const hex = (bytes: ArrayBuffer) =>
  Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
export const digest = async (s: string) =>
  hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
export async function verifier(password: string, salt: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  return hex(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: new TextEncoder().encode(salt),
        iterations: 100000,
        hash: "SHA-256",
      },
      key,
      256,
    ),
  );
}
const cookieName = "kalakriti_session";
export const sessionCookie = (token: string, seconds: number) =>
  cookieName +
  "=" +
  token +
  "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" +
  seconds;
export async function member(request: Request) {
  const token = request.headers
    .get("cookie")
    ?.split(/;\s*/)
    .find((c) => c.startsWith(cookieName + "="))
    ?.slice(cookieName.length + 1);
  if (!token || !/^[a-f0-9-]{72}$/.test(token)) return null;
  return bindings()
    .DB.prepare(
      "SELECT a.id,a.name,a.login,a.role,a.temporary_until FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token=? AND s.expires>? AND (a.temporary_until IS NULL OR a.temporary_until>?)",
    )
    .bind(await digest(token), Date.now(), Date.now())
    .first<Member>();
}
export async function authenticate(request: Request, role?: string) {
  const user = await member(request);
  if (!user) throw new FormError("Please log in.", 401);
  if (role && user.role !== role)
    throw new FormError("Administrator access is required.", 403);
  return user;
}
export async function limit(request: Request, group: string, max: number) {
  const db = bindings().DB,
    now = Date.now(),
    key = await digest(
      group + ":" + (request.headers.get("CF-Connecting-IP") || "local"),
    );
  const count = await db
    .prepare(
      "INSERT INTO auth_limits VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN until_ms<=? THEN 1 ELSE attempts+1 END, until_ms=CASE WHEN until_ms<=? THEN excluded.until_ms ELSE until_ms END RETURNING attempts",
    )
    .bind(key, now + 900000, now, now)
    .first<{ attempts: number }>();
  if (!count || count.attempts > max)
    throw new FormError("Too many attempts. Try again in 15 minutes.", 429);
}
export async function newSession(user: Member) {
  const token = crypto.randomUUID() + crypto.randomUUID(),
    now = Date.now(),
    expires = Math.min(now + 7 * 86400000, user.temporary_until ?? Infinity),
    db = bindings().DB;
  await db.batch([
    db.prepare("DELETE FROM sessions WHERE expires<=?").bind(now),
    db.prepare("DELETE FROM auth_limits WHERE until_ms<=?").bind(now),
    db
      .prepare("INSERT INTO sessions VALUES(?,?,?)")
      .bind(await digest(token), user.id, expires),
  ]);
  return Response.json(
    { user },
    {
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": sessionCookie(token, Math.floor((expires - now) / 1000)),
      },
    },
  );
}
export const field = (v: unknown, max: number, required = true) => {
  if (typeof v !== "string" || v.trim().length > max || (required && !v.trim()))
    throw new FormError("Please check the required text fields.");
  return v.trim();
};
export function password(v: unknown) {
  if (typeof v !== "string" || v.length < 12 || v.length > 128)
    throw new FormError("Choose a password between 12 and 128 characters.");
  return v;
}
export async function accountAction(
  action: string,
  b: Record<string, unknown>,
  req: Request,
) {
  const db = bindings().DB;
  if (action === "session") return { user: await member(req) };
  if (action === "signup" || action === "create-admin") {
    const admin = action === "create-admin";
    if (admin) await authenticate(req, "admin");
    else await limit(req, "signup", 12);
    const login = field(b.email, 254).toLowerCase(),
      name = field(b.name, 100),
      pass = password(b.password);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(login))
      throw new FormError("Enter a valid email address.");
    const id = crypto.randomUUID(),
      salt = crypto.randomUUID(),
      role = admin ? "admin" : "customer";
    const saved = await db
      .prepare(
        "INSERT INTO accounts(id,name,login,role,salt,verifier) VALUES(?,?,?,?,?,?) ON CONFLICT(login) DO NOTHING",
      )
      .bind(id, name, login, role, salt, await verifier(pass, salt))
      .run();
    if (!saved.meta.changes)
      throw new FormError("This email is already registered.", 409);
    return admin
      ? { ok: true }
      : newSession({ id, name, login, role, temporary_until: null });
  }
  if (action === "login") {
    await limit(req, "login", 25);
    const login = field(b.login, 254).toLowerCase(),
      pass = typeof b.password === "string" ? b.password : "";
    if (pass.length > 128) throw new FormError("Invalid credentials.", 401);
    const row = await db
      .prepare("SELECT * FROM accounts WHERE login=?")
      .bind(login)
      .first<
        Member & { salt: string; verifier: string; setup_hash: string | null }
      >();
    const actual = await verifier(pass, row?.salt ?? "invalid-login");
    if (!row || actual !== row.verifier)
      throw new FormError("Invalid credentials.", 401);
    if (
      row.temporary_until &&
      (Date.now() >= row.temporary_until ||
        (await digest(String(b.code ?? ""))) !== row.setup_hash)
    )
      throw new FormError(
        "Enter the private setup code and sign in before the temporary login expires.",
        401,
      );
    const { id, name, login: identifier, role, temporary_until } = row;
    return newSession({ id, name, login: identifier, role, temporary_until });
  }
  if (action === "finish-setup") {
    await limit(req, "owner-setup", 10);
    const db = bindings().DB,
      salt = crypto.randomUUID(),
      secret = await digest(field(b.code, 100));
    const target = await db
      .prepare(
        "SELECT id,name,login,role,temporary_until FROM accounts WHERE login='admin' AND setup_hash=? AND temporary_until>?",
      )
      .bind(secret, Date.now() - 7 * 86400000)
      .first<Member>();
    if (!target)
      throw new FormError("This setup code is invalid or expired.", 401);
    const hash = await verifier(password(b.password), salt);
    const result = await db.batch([
      db
        .prepare(
          "UPDATE accounts SET salt=?,verifier=?,setup_hash=NULL,temporary_until=NULL WHERE id=? AND setup_hash=?",
        )
        .bind(salt, hash, target.id, secret),
      db.prepare("DELETE FROM sessions WHERE account_id=?").bind(target.id),
    ]);
    if (!result[0].meta.changes)
      throw new FormError("The setup code has already been used.", 409);
    return newSession({ ...target, temporary_until: null });
  }
  const user = await authenticate(req);
  if (action === "my-orders")
    return (
      await db
        .prepare(
          "SELECT reference,status,total_rupees,created_at,carrier,tracking FROM orders WHERE account_id=? ORDER BY rowid DESC",
        )
        .bind(user.id)
        .all()
    ).results;
  if (action === "logout") {
    const token =
      req.headers
        .get("cookie")
        ?.split(/;\s*/)
        .find((x) => x.startsWith(cookieName + "="))
        ?.slice(cookieName.length + 1) ?? "";
    await db
      .prepare("DELETE FROM sessions WHERE token=?")
      .bind(await digest(token))
      .run();
    return Response.json(
      { ok: true },
      {
        headers: {
          "Set-Cookie": sessionCookie("", 0),
          "Cache-Control": "no-store",
        },
      },
    );
  }
  if (action === "password") {
    const row = await db
      .prepare("SELECT verifier,salt FROM accounts WHERE id=?")
      .bind(user.id)
      .first<{ verifier: string; salt: string }>();
    if (
      !row ||
      (await verifier(
        typeof b.current === "string" && b.current.length <= 128
          ? b.current
          : "",
        row.salt,
      )) !== row.verifier
    )
      throw new FormError("Current password is incorrect.");
    const salt = crypto.randomUUID();
    const result = await db.batch([
      db
        .prepare(
          "UPDATE accounts SET salt=?,verifier=?,temporary_until=NULL,setup_hash=NULL WHERE id=? AND verifier=?",
        )
        .bind(
          salt,
          await verifier(password(b.password), salt),
          user.id,
          row.verifier,
        ),
      db.prepare("DELETE FROM sessions WHERE account_id=?").bind(user.id),
    ]);
    if (!result[0].meta.changes) throw new FormError("Sign in again.", 401);
    return newSession({ ...user, temporary_until: null });
  }
  throw new FormError("Unknown action.", 404);
}
