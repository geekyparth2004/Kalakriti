import { env } from "cloudflare:workers";
import { giftFee, isLine } from "@/lib/catalog";
import { member } from "@/lib/account-server";
import { readCatalog } from "@/lib/live-catalog";
import type { CartLine } from "@/lib/catalog";

const json = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { "Cache-Control": "no-store" } });
const error = (message: string, status = 400) =>
  json({ error: message }, status);
const emailValid = (s: string) =>
  s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const textValue = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  const origin = request.headers.get("Origin");
  if (origin && new URL(request.url).origin !== origin)
    return error("Please use the storefront form.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return error("JSON required.", 415);
  const raw = await request.text();
  if (raw.length > 20000) return error("Request is too large.", 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return error("Please check the form and try again.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return error("Invalid form.");
  const db = (env as unknown as Cloudflare.Env).DB;
  try {
    if (action === "order") {
      const c = body.customer || {};
      const customer = Object.fromEntries(
        ["name", "email", "phone", "address", "city", "state", "pin"].map(
          (k) => [k, textValue(c[k])],
        ),
      );
      customer.email = customer.email.toLowerCase();
      if (
        !emailValid(customer.email) ||
        !/^\d{10}$/.test(customer.phone) ||
        !/^[1-9]\d{5}$/.test(customer.pin) ||
        ["name", "address", "city", "state"].some(
          (k) => !customer[k] || customer[k].length > 240,
        )
      )
        return error(
          "Enter your full delivery address, a valid email and a 10-digit mobile number.",
        );
      const lines: CartLine[] = body.lines;
      if (
        !Array.isArray(lines) ||
        !lines.length ||
        lines.length > 48 ||
        !lines.every(isLine)
      )
        return error(
          "Your bag has an unavailable item or quantity. Review it and try again.",
        );
      if (
        new Set(lines.map((l) => l.id + String(l.gift))).size !== lines.length
      )
        return error("Repeated item in bag.");
      const key = textValue(body.key);
      if (!/^[0-9a-f-]{36}$/i.test(key))
        return error("Refresh checkout and try again.");
      const existing = await db
        .prepare(
          "SELECT reference,total_rupees,status,customer_json,lines_json FROM orders WHERE request_key=?",
        )
        .bind(key)
        .first<{
          reference: string;
          total_rupees: number;
          status: string;
          customer_json: string;
          lines_json: string;
        }>();
      if (existing) {
        const old = JSON.parse(existing.lines_json) as CartLine[];
        if (
          existing.customer_json !== JSON.stringify(customer) ||
          old.length !== lines.length ||
          !old.every(
            (l, i) =>
              l.id === lines[i].id &&
              l.qty === lines[i].qty &&
              l.gift === lines[i].gift,
          )
        )
          return error("Checkout key already used.", 409);
        return json(
          {
            reference: existing.reference,
            total: existing.total_rupees,
            status: existing.status,
          },
          201,
        );
      }
      const catalog = await readCatalog(),
        productById = new Map(catalog.products.map((p) => [p.id, p]));
      if (lines.some((l) => !productById.has(l.id)))
        return error("An item is no longer available. Refresh your bag.", 409);
      const items = lines.map((l) => {
        const p = productById.get(l.id)!;
        return {
          id: p.id,
          name: p.name,
          price: p.price,
          qty: l.qty,
          gift: l.gift,
        };
      });
      const total = items.reduce(
        (sum, l) => sum + (l.price + (l.gift ? giftFee : 0)) * l.qty,
        0,
      );
      const bytes = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(JSON.stringify([customer, items])),
      );
      const hash = Array.from(new Uint8Array(bytes), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("");
      const reference =
        "KL-" +
        crypto.randomUUID().replaceAll("-", "").slice(0, 16).toUpperCase();
      await db
        .prepare(
          "INSERT INTO orders (reference,request_key,request_hash,customer_json,lines_json,total_rupees,tracked,account_id) VALUES(?,?,?,?,?,?,1,?) ON CONFLICT(request_key) DO NOTHING",
        )
        .bind(
          reference,
          key,
          hash,
          JSON.stringify(customer),
          JSON.stringify(items),
          total,
          (await member(request))?.id ?? null,
        )
        .run();
      const saved = await db
        .prepare(
          "SELECT reference,request_hash,total_rupees,status FROM orders WHERE request_key=?",
        )
        .bind(key)
        .first<{
          reference: string;
          request_hash: string;
          total_rupees: number;
          status: string;
        }>();
      if (saved?.request_hash !== hash)
        return error(
          "This checkout was already submitted. Review your orders before trying again.",
          409,
        );
      return json(
        {
          reference: saved.reference,
          total: saved.total_rupees,
          status: saved.status,
        },
        201,
      );
    }
    if (action === "lookup") {
      const reference = textValue(body.reference).toUpperCase();
      const email = textValue(body.email).toLowerCase();
      if (!emailValid(email) || !/^KL-[0-9A-F]{16}$/.test(reference))
        return error("Enter your order reference and checkout email.");
      const order = await db
        .prepare(
          "SELECT reference,total_rupees AS total,status,carrier,tracking,lines_json,created_at FROM orders WHERE reference=? AND json_extract(customer_json,'$.email')=?",
        )
        .bind(reference, email)
        .first<{
          reference: string;
          total: number;
          status: string;
          carrier: string;
          tracking: string;
          lines_json: string;
          created_at: string;
        }>();
      if (!order)
        return error("No order matches that reference and email.", 404);
      return json({
        reference: order.reference,
        total: order.total,
        status: order.status,
        carrier: order.carrier,
        tracking: order.tracking,
        items: JSON.parse(order.lines_json),
        created: order.created_at,
      });
    }
    const email = textValue(body.email).toLowerCase();
    if (!emailValid(email)) return error("Enter a valid email address.");
    if (action === "subscribe") {
      await db
        .prepare(
          "INSERT INTO subscribers (email) VALUES(?) ON CONFLICT(email) DO NOTHING",
        )
        .bind(email)
        .run();
      return json({ ok: true });
    }
    if (action === "inquiry") {
      const name = textValue(body.name),
        message = textValue(body.message),
        kind = textValue(body.kind);
      if (
        !name ||
        name.length > 100 ||
        !message ||
        message.length > 3000 ||
        !["contact", "bulk-order", "corporate-gifting"].includes(kind)
      )
        return error("Please complete the enquiry form.");
      await db
        .prepare(
          "INSERT INTO inquiries (kind,name,email,message) VALUES(?,?,?,?)",
        )
        .bind(kind, name, email, message)
        .run();
      return json({ ok: true }, 201);
    }
    return error("Page not found.", 404);
  } catch (e) {
    if (e instanceof Error && /stock >= 0|catalog changed/i.test(e.message))
      return error(
        "An item changed price or has insufficient stock. Refresh your bag.",
        409,
      );
    console.error(
      "Storefront storage request failed",
      action,
      e instanceof Error ? e.name : "Error",
    );
    return error(
      "We couldn’t save or retrieve your request just now. Please try again.",
      503,
    );
  }
}
