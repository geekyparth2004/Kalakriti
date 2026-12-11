"use client";
import { useState, type FormEvent, useEffect, useRef } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useShop, post } from "./Store";
import { photo, money, linePrice } from "@/lib/catalog";
type Receipt = { reference: string; total: number; status: string };
function previous(): Receipt[] {
  try {
    return JSON.parse(localStorage.getItem("kalakriti.orders") || "[]");
  } catch {
    return [];
  }
}
function Field({
  label,
  name,
  type = "text",
  auto,
  pattern,
  max = 100,
  title,
}: {
  label: string;
  name: string;
  type?: string;
  auto?: string;
  pattern?: string;
  max?: number;
  title?: string;
}) {
  return (
    <label className="field">
      {label}
      <input
        required
        name={name}
        type={type}
        autoComplete={auto}
        pattern={pattern}
        maxLength={max}
        title={title}
        inputMode={name === "pin" || name === "phone" ? "numeric" : undefined}
      />
    </label>
  );
}
const states =
  "Andaman and Nicobar Islands|Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chandigarh|Chhattisgarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Goa|Gujarat|Haryana|Himachal Pradesh|Jammu and Kashmir|Jharkhand|Karnataka|Kerala|Ladakh|Lakshadweep|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Puducherry|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal".split(
    "|",
  );
export function Checkout() {
  const { byId: productById, lines, clear, ready } = useShop(),
    [receipt, setReceipt] = useState<Receipt | null>(null),
    [busy, setBusy] = useState(false),
    [err, setErr] = useState("");
  const pending = useRef(false),
    fallback = useRef({ sig: "", key: "" });
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setErr("");
    const customer = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const bytes = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(JSON.stringify([customer, lines])),
      );
      const sig = Array.from(new Uint8Array(bytes), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("");
      let attempt = fallback.current;
      try {
        attempt =
          JSON.parse(sessionStorage.getItem("kalakriti.checkout") || "null") ||
          attempt;
      } catch {}
      if (attempt.sig !== sig || !attempt.key) {
        attempt = { sig, key: crypto.randomUUID() };
        fallback.current = attempt;
        try {
          sessionStorage.setItem("kalakriti.checkout", JSON.stringify(attempt));
        } catch {}
      }
      const saved: Receipt = await post<Receipt>("order", {
        key: attempt.key,
        customer,
        lines,
      });
      setReceipt(saved);
      try {
        localStorage.setItem(
          "kalakriti.orders",
          JSON.stringify(
            [
              saved,
              ...previous().filter((r) => r.reference !== saved.reference),
            ].slice(0, 20),
          ),
        );
        sessionStorage.removeItem("kalakriti.checkout");
      } catch {}
      clear();
      window.scrollTo(0, 0);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  if (receipt)
    return (
      <main className="wrap completion">
        <span className="check">
          <Check />
        </span>
        <h1>Thank you for your order</h1>
        <p>
          Your order has been received. Keep the reference below to check its
          status.
        </p>
        <div className="receipt">
          <span>
            Order reference <strong>{receipt.reference}</strong>
          </span>
          <span>
            Pay on delivery <strong>{money(receipt.total)}</strong>
          </span>
        </div>
        <a className="solid" href="/account">
          My orders
        </a>
        <a className="text-link" href="/collections/all">
          Continue shopping
        </a>
      </main>
    );
  if (!ready) return <main className="wrap section">Loading checkout…</main>;
  if (!lines.length)
    return (
      <main className="empty wrap">
        <ShoppingBag />
        <h1>Your bag is empty</h1>
        <a className="solid" href="/collections/all">
          Browse the collection
        </a>
      </main>
    );
  const total = lines.reduce((n, l) => n + linePrice(l, productById), 0);
  return (
    <main className="wrap checkout">
      <p className="crumb">
        <a href="/cart">Shopping bag</a> / Checkout
      </p>
      <h1>Checkout</h1>
      <div className="checkout-cols">
        <form onSubmit={submit}>
          <h2>Contact</h2>
          <Field
            label="Email address"
            name="email"
            type="email"
            auto="email"
            max={254}
          />
          <h2>Delivery address</h2>
          <div className="form-grid">
            <Field label="Full name" name="name" auto="name" />
            <Field
              label="Mobile number"
              name="phone"
              type="tel"
              auto="tel-national"
              pattern="[0-9]{10}"
              max={10}
              title="Enter a 10-digit mobile number"
            />
          </div>
          <Field
            label="House, street and locality"
            name="address"
            auto="street-address"
            max={240}
          />
          <div className="form-grid">
            <Field label="Town or city" name="city" auto="address-level2" />
            <Field
              label="PIN code"
              name="pin"
              auto="postal-code"
              pattern="[1-9][0-9]{5}"
              max={6}
              title="Enter a 6-digit Indian PIN code"
            />
          </div>
          <label className="field">
            State or union territory
            <select
              name="state"
              required
              defaultValue=""
              autoComplete="address-level1"
            >
              <option value="" disabled>
                Select state
              </option>
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <h2>Payment</h2>
          <div className="payment">
            <strong>Cash on delivery</strong>
            <p>
              Pay {money(total)} when your order arrives. Delivery is included
              within India.
            </p>
          </div>
          <p className="fine">
            By placing an order, you agree to the{" "}
            <a href="/pages/terms">terms of sale</a> and{" "}
            <a href="/pages/privacy">privacy policy</a>.
          </p>
          {err && (
            <p className="error" role="alert">
              {err}
            </p>
          )}
          <button className="solid" disabled={busy}>
            {busy ? "Placing order…" : "Place order · " + money(total)}
          </button>
        </form>
        <aside className="summary">
          <h2>Order summary</h2>
          {lines.map((l) => {
            const p = productById.get(l.id)!;
            return (
              <div className="summary-line" key={l.id + String(l.gift)}>
                <img src={p.images?.[0] ?? photo(l.id)} alt="" />
                <div>
                  {p.name}
                  <small>
                    Qty {l.qty}
                    {l.gift ? " · Gift box" : ""}
                  </small>
                </div>
                <strong>{money(linePrice(l, productById))}</strong>
              </div>
            );
          })}
          <div className="totals">
            <p>
              Subtotal <span>{money(total)}</span>
            </p>
            <p>
              Standard delivery <span>Included</span>
            </p>
            <hr />
            <p>
              <strong>Total</strong>
              <strong>{money(total)}</strong>
            </p>
          </div>
          <a className="text-link" href="/cart">
            Edit bag
          </a>
        </aside>
      </div>
    </main>
  );
}
type Tracked = Receipt & {
  carrier: string;
  tracking: string;
  items: { id: string; qty: number; name: string; gift: boolean }[];
  created: string;
};
export function Orders() {
  const [recent, setRecent] = useState<Receipt[]>([]),
    [order, setOrder] = useState<Tracked | null>(null),
    [ref, setRef] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => setRecent(previous()), []);
  return (
    <main className="narrow">
      <h1>My orders</h1>
      <p>
        Look up an order with its reference and the email address used at
        checkout.
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          setOrder(null);
          const body = Object.fromEntries(new FormData(e.currentTarget));
          try {
            setOrder(await post<Tracked>("lookup", body));
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="field">
          Order reference
          <input
            required
            name="reference"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="KL-…"
            maxLength={19}
          />
        </label>
        <Field
          label="Checkout email address"
          name="email"
          type="email"
          auto="email"
          max={254}
        />
        <button className="solid" disabled={busy}>
          {busy ? "Finding order…" : "Find order"}
        </button>
      </form>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {order && (
        <section className="order-result" aria-live="polite">
          <h2>{order.status}</h2>
          {order.carrier && (
            <p>
              {order.carrier} · {order.tracking}
            </p>
          )}
          <p>
            {order.reference} · {order.created.slice(0, 10)}
          </p>
          <ul>
            {order.items.map((l) => (
              <li key={l.id + String(l.gift)}>
                {l.name} × {l.qty}
                {l.gift ? " · Gift box" : ""}
              </li>
            ))}
          </ul>
          <strong>Cash on delivery · {money(order.total)}</strong>
        </section>
      )}
      {recent.length > 0 && (
        <section className="order-result">
          <h2>Orders on this device</h2>
          {recent.map((r) => (
            <button
              className="recent-order"
              key={r.reference}
              onClick={() => {
                setRef(r.reference);
                setOrder(null);
                setError("");
              }}
            >
              {r.reference} <span>{money(r.total)}</span>
            </button>
          ))}
        </section>
      )}
    </main>
  );
}
export function Inquiry({ kind }: { kind: string }) {
  const [busy, setBusy] = useState(false),
    [msg, setMsg] = useState("");
  return (
    <form
      className="inquiry"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        setMsg("");
        try {
          await post("inquiry", {
            ...Object.fromEntries(new FormData(form)),
            kind,
          });
          setMsg("Your enquiry has been received.");
          form.reset();
        } catch (e) {
          setMsg((e as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="form-grid">
        <Field name="name" label="Full name" auto="name" />
        <Field
          name="email"
          label="Email address"
          type="email"
          auto="email"
          max={254}
        />
      </div>
      <label className="field">
        {kind === "contact"
          ? "How can we help?"
          : "Products, quantities and delivery date"}
        <textarea name="message" required rows={5} maxLength={3000} />
      </label>
      <button className="solid" disabled={busy}>
        {busy ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status">{msg}</p>
    </form>
  );
}
