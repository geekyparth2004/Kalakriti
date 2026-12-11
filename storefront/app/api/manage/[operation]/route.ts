import { accountAction, authenticate, FormError } from "@/lib/account-server";
import { management } from "@/lib/management";
import { bindings } from "@/lib/live-catalog";
const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
async function bounded(req: Request, max: number) {
  if (Number(req.headers.get("content-length")) > max)
    throw new FormError("File or form is too large.", 413);
  const reader = req.body?.getReader();
  if (!reader) throw new FormError("Empty request.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) {
      await reader.cancel();
      throw new FormError("File or form is too large.", 413);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const part of chunks) {
    bytes.set(part, offset);
    offset += part.length;
  }
  return bytes;
}
export async function POST(
  req: Request,
  { params }: { params: Promise<{ operation: string }> },
) {
  try {
    const origin = req.headers.get("Origin");
    if (origin && origin !== new URL(req.url).origin)
      throw new FormError("Use the storefront to submit this form.", 403);
    const { operation } = await params;
    if (operation === "photo") {
      await authenticate(req, "admin");
      const bytes = await bounded(req, 5 * 1024 * 1024);
      const match = (at: number, pattern: number[]) =>
        pattern.every((v, i) => bytes[at + i] === v);
      const type = match(0, [255, 216, 255])
        ? "jpg"
        : match(0, [137, 80, 78, 71, 13, 10, 26, 10])
          ? "png"
          : match(0, [82, 73, 70, 70]) && match(8, [87, 69, 66, 80])
            ? "webp"
            : null;
      if (!type) throw new FormError("Choose a JPEG, PNG or WebP image.");
      const key = crypto.randomUUID() + "." + type;
      await bindings().PHOTOS.put(key, bytes, {
        httpMetadata: {
          contentType: "image/" + (type === "jpg" ? "jpeg" : type),
        },
      });
      return reply({ path: "/media/" + key }, 201);
    }
    if (!req.headers.get("content-type")?.includes("application/json"))
      throw new FormError("JSON required.", 415);
    let b;
    try {
      b = JSON.parse(new TextDecoder().decode(await bounded(req, 24000)));
    } catch (e) {
      if (e instanceof FormError) throw e;
      throw new FormError("Invalid form.");
    }
    if (!b || typeof b !== "object" || Array.isArray(b))
      throw new FormError("Invalid form.");
    const result = await ([
      "session",
      "signup",
      "create-admin",
      "login",
      "logout",
      "password",
      "finish-setup",
      "my-orders",
    ].includes(operation)
      ? accountAction(operation, b, req)
      : management(operation, b, req));
    return result instanceof Response ? result : reply(result);
  } catch (e) {
    if (e instanceof FormError) return reply({ error: e.message }, e.status);
    console.error(
      "Management request failed",
      e instanceof Error ? e.name : "Error",
    );
    return reply(
      { error: "The store could not complete this request. Please try again." },
      503,
    );
  }
}
