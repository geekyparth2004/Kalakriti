"use client";
import { useEffect, useState, type FormEvent } from "react";
import { post } from "@/components/shop/Store";
import { Orders } from "@/components/shop/Checkout";
import { money } from "@/lib/catalog";
import type { MemberView, Delivery } from "@/lib/operations";
export const api = <T,>(operation: string, data: unknown = {}) =>
  post<T>("manage/" + operation, data);
export function AuthForm({ admin = false }: { admin?: boolean }) {
  const [signup, setSignup] = useState(false),
    [identifier, setIdentifier] = useState(""),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setMessage("");
    try {
      const { user } = await api<{ user: MemberView }>(
        signup ? "signup" : "login",
        data,
      );
      location.assign(user.role === "admin" ? "/admin" : "/account");
    } catch (err) {
      setMessage((err as Error).message);
      setBusy(false);
    }
  }
  return (
    <section className="auth-panel">
      <div className="auth-tabs">
        {(!admin ? ["Log in", "Sign up"] : ["Admin login"]).map((label, i) => (
          <button
            key={label}
            aria-pressed={signup === (i === 1)}
            onClick={() => {
              setSignup(i === 1);
              setMessage("");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <h1>
        {signup
          ? "Create your account"
          : admin
            ? "Store administration"
            : "Welcome back"}
      </h1>
      <form key={String(signup)} onSubmit={submit}>
        {signup && (
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
        )}
        <label>
          {signup ? "Email address" : "Email or username"}
          <input
            name={signup ? "email" : "login"}
            type={signup ? "email" : "text"}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete={signup ? "email" : "username"}
            required
            maxLength={254}
          />
        </label>
        <label>
          {signup ? "Create password" : "Password"}
          <input
            type="password"
            name="password"
            autoComplete={signup ? "new-password" : "current-password"}
            required
            minLength={signup ? 12 : 1}
            maxLength={128}
          />
          {signup && <small>Use at least 12 characters.</small>}
        </label>
        {!signup && identifier.trim().toLowerCase() === "admin" && (
          <label>
            Temporary setup code
            <input name="code" autoComplete="off" />
            <small>Only needed while using the temporary password.</small>
          </label>
        )}
        <button className="solid" disabled={busy}>
          {busy ? "Please wait…" : signup ? "Create account" : "Log in"}
        </button>
        {message && <p role="alert">{message}</p>}
      </form>
      {admin && (
        <details>
          <summary>Set the owner password with your setup code</summary>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const data = Object.fromEntries(new FormData(e.currentTarget));
              setBusy(true);
              setMessage("");
              try {
                await api("finish-setup", data);
                location.assign("/admin");
              } catch (err) {
                setMessage((err as Error).message);
                setBusy(false);
              }
            }}
          >
            <label>
              Private setup code
              <input name="code" required autoComplete="off" />
            </label>
            <label>
              New password
              <input
                name="password"
                type="password"
                minLength={12}
                maxLength={128}
                required
                autoComplete="new-password"
              />
            </label>
            <button className="solid" disabled={busy}>
              Set password and sign in
            </button>
          </form>
        </details>
      )}
      {admin && (
        <a className="text-link" href="/account">
          Customer login and sign up
        </a>
      )}
    </section>
  );
}
export function Credentials({
  adminCreation = false,
  onDone,
}: {
  adminCreation?: boolean;
  onDone?: () => void;
}) {
  const [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        setMsg("");
        try {
          await api(
            adminCreation ? "create-admin" : "password",
            Object.fromEntries(new FormData(form)),
          );
          form.reset();
          setMsg(
            adminCreation
              ? "Administrator created. They can now log in with their email."
              : "Password updated.",
          );
          onDone?.();
        } catch (err) {
          setMsg((err as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      {adminCreation ? (
        <>
          <label>
            Name
            <input name="name" required maxLength={100} />
          </label>
          <label>
            Email address
            <input name="email" type="email" required maxLength={254} />
          </label>
        </>
      ) : (
        <label>
          Current password
          <input
            name="current"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
      )}
      <label>
        {adminCreation ? "Create password" : "New password"}
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          maxLength={128}
        />
        <small>At least 12 characters</small>
      </label>
      <button className="solid" disabled={busy}>
        {adminCreation ? "Create administrator" : "Save password"}
      </button>
      <p role="status">{msg}</p>
    </form>
  );
}
export function SignOut() {
  const [err, setErr] = useState("");
  return (
    <>
      <button
        className="text-link"
        onClick={async () => {
          try {
            await api("logout");
            location.assign("/account");
          } catch (e) {
            setErr((e as Error).message);
          }
        }}
      >
        Sign out
      </button>
      {err && <span role="alert">{err}</span>}
    </>
  );
}
export function CustomerAccount() {
  const [user, setUser] = useState<MemberView | null | undefined>(undefined),
    [orders, setOrders] = useState<Delivery[]>([]),
    [error, setError] = useState("");
  useEffect(() => {
    api<{ user: MemberView | null }>("session")
      .then(async (r) => {
        setUser(r.user);
        if (r.user) setOrders(await api<Delivery[]>("my-orders"));
      })
      .catch((e) => setError(e.message));
  }, []);
  return (
    <div className="management account-area">
      {error && <p role="alert">{error}</p>}
      {user === undefined ? (
        <p>Loading account…</p>
      ) : user ? (
        <section className="auth-panel">
          <h1>{user.name}’s account</h1>
          <p>{user.login}</p>
          <div className="action-row">
            {user.role === "admin" && (
              <a className="solid" href="/admin">
                Open dashboard
              </a>
            )}
            <SignOut />
          </div>
          <h2>Your purchases</h2>
          {orders.length ? (
            orders.map((o) => (
              <article key={o.reference}>
                <strong>{o.reference}</strong> · {o.status} ·{" "}
                {money(o.total_rupees)}
                <p>
                  {o.carrier} {o.tracking}
                </p>
              </article>
            ))
          ) : (
            <p>Orders placed while signed in will appear here.</p>
          )}
          <details>
            <summary>Change password</summary>
            <Credentials />
          </details>
        </section>
      ) : (
        <AuthForm />
      )}
      <details className="guest-track">
        <summary>Track an order with a reference</summary>
        <Orders />
      </details>
    </div>
  );
}
