"use client";
import { useEffect, useState } from "react";
import { api } from "./Account";
import { stages, type AdminOrder } from "@/lib/operations";
import { money } from "@/lib/catalog";
export function Fulfillment({
  compact = false,
  onSaved,
  initialStage = "",
}: {
  compact?: boolean;
  onSaved: () => void;
  initialStage?: string;
}) {
  const [stage, setStage] = useState(initialStage),
    [query, setQuery] = useState(""),
    [page, setPage] = useState(0),
    [revision, refresh] = useState(0),
    [data, setData] = useState<{ rows: AdminOrder[]; total: number } | null>(
      null,
    ),
    [error, setError] = useState(""),
    [editing, setEditing] = useState<AdminOrder | null>(null),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    let live = true;
    setData(null);
    setError("");
    const timer = setTimeout(
      () =>
        api<{ rows: AdminOrder[]; total: number }>("orders", {
          stage,
          query,
          page,
        })
          .then((d) => {
            if (live) setData(d);
          })
          .catch((e) => {
            if (live) setError(e.message);
          }),
      120,
    );
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [stage, query, page, revision]);
  return (
    <section className="ops-panel">
      <h2>{compact ? "Recent orders" : "Order fulfillment"}</h2>
      {!compact && (
        <div className="action-row">
          <input
            type="search"
            aria-label="Find order"
            placeholder="Reference, buyer or tracking number"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
          <select
            aria-label="Filter order status"
            value={stage}
            onChange={(e) => {
              setStage(e.target.value);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {stages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      {!data && !error ? (
        <p>Loading orders…</p>
      ) : data?.rows.length ? (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Buyer</th>
                <th>Status</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.rows.slice(0, compact ? 5 : 25).map((o) => (
                <tr key={o.reference}>
                  <td>
                    <strong>{o.reference}</strong>
                    <small>{o.created_at.slice(0, 10)}</small>
                  </td>
                  <td>{o.customer.name}</td>
                  <td>
                    <span className="status-pill">{o.status}</span>
                  </td>
                  <td>{money(o.total_rupees)}</td>
                  <td>
                    <button
                      onClick={() => {
                        setEditing(o);
                        setError("");
                      }}
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : data ? (
        <p>No orders match this view.</p>
      ) : null}
      {!compact && data && data.total > 25 && (
        <div className="action-row">
          <button disabled={!page} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          Page {page + 1} of {Math.ceil(data.total / 25)}
          <button
            disabled={(page + 1) * 25 >= data.total}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
      {editing && (
        <form
          key={editing.reference}
          className="shipment"
          onSubmit={async (e) => {
            e.preventDefault();
            const b = Object.fromEntries(new FormData(e.currentTarget));
            setError("");
            setBusy(true);
            try {
              await api("shipment", {
                ...b,
                reference: editing.reference,
                version: editing.version,
              });
              setEditing(null);
              refresh((v) => v + 1);
              onSaved();
            } catch (err) {
              setError((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <h3>{editing.reference}</h3>
          <p>
            {editing.customer.name} · {editing.customer.email} ·{" "}
            {editing.customer.phone}
          </p>
          <p>
            {[
              editing.customer.address,
              editing.customer.city,
              editing.customer.state,
              editing.customer.pin,
            ].join(", ")}
          </p>
          <ul>
            {editing.items.map((l) => (
              <li key={l.id + String(l.gift)}>
                {l.qty} × {l.name} · {money(l.price)}{" "}
                {l.gift ? "· Gift box" : ""}
              </li>
            ))}
          </ul>
          <div className="form-grid">
            <label>
              Status
              <select name="status" defaultValue={editing.status}>
                {stages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Carrier
              <input
                name="carrier"
                defaultValue={editing.carrier}
                maxLength={100}
              />
            </label>
            <label>
              Tracking number
              <input
                name="tracking"
                defaultValue={editing.tracking}
                maxLength={120}
              />
            </label>
          </div>
          <div className="action-row">
            <button className="solid" disabled={busy}>
              Save shipment
            </button>
            <button type="button" onClick={() => setEditing(null)}>
              Close
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
