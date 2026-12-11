"use client";
import { useEffect, useState } from "react";
import {
  Archive,
  Boxes,
  ClipboardList,
  FolderOpen,
  LayoutDashboard,
  Package,
  Plus,
  Settings,
} from "lucide-react";
import { api, AuthForm, Credentials, SignOut } from "./Account";
import { ProductEditor } from "./ProductEditor";
import { Fulfillment } from "./Fulfillment";
import type { Collection, LiveProduct } from "@/lib/live-catalog";
import type { MemberView } from "@/lib/operations";
import { money } from "@/lib/catalog";
const sections = [
  ["Overview", LayoutDashboard],
  ["Products", Package],
  ["Inventory", Boxes],
  ["Categories", FolderOpen],
  ["Orders", ClipboardList],
  ["Settings", Settings],
] as const;
type Section = (typeof sections)[number][0];
type Data = {
  products: LiveProduct[];
  collections: Collection[];
  metrics: {
    orders: number;
    buyers: number;
    pending: number;
    transit: number;
    value: number;
  };
  sales: { id: string; sold: number }[];
};
export function Dashboard() {
  const [user, setUser] = useState<MemberView | null | undefined>(),
    [data, setData] = useState<Data | null>(null),
    [tab, setTab] = useState<Section>("Overview"),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [editor, setEditor] = useState<LiveProduct | null | undefined>(),
    [query, setQuery] = useState(""),
    [group, setGroup] = useState(""),
    [stockFilter, setStockFilter] = useState(""),
    [editGroup, setEditGroup] = useState<Collection | null>(null),
    [revision, setRevision] = useState(0),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    let live = true;
    api<{ user: MemberView | null }>("session")
      .then((r) => {
        if (live) setUser(r.user);
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (user?.role !== "admin") return;
    let live = true;
    api<Data>("dashboard")
      .then((d) => {
        if (live) setData(d);
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    return () => {
      live = false;
    };
  }, [user, revision]);
  function saved(message: string) {
    setError("");
    setNotice(message);
    setRevision((v) => v + 1);
  }
  function navigate(t: Section) {
    setTab(t);
    setEditor(undefined);
    setEditGroup(null);
    setNotice("");
    setError("");
    setQuery("");
    setGroup("");
    setStockFilter("");
  }
  if (user === undefined)
    return (
      <main className="management auth-panel">
        {error || "Loading account…"}
      </main>
    );
  if (!user)
    return (
      <main className="management account-area">
        <AuthForm admin />
      </main>
    );
  if (user.role !== "admin")
    return (
      <main className="management auth-panel">
        <h1>Administrator access required</h1>
        <p>You’re signed in as {user.login}.</p>
        <SignOut />
      </main>
    );
  const filtered = data?.products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) &&
      (!group || p.tags.includes(group)) &&
      (!stockFilter ||
        (stockFilter === "unknown"
          ? p.stock === null
          : p.stock !== null && p.stock <= 5)),
  );
  const sold = new Map(data?.sales.map((s) => [s.id, s.sold])),
    unknown = data?.products.filter((p) => p.stock === null).length ?? 0;
  return (
    <main className="management ops">
      <div className="ops-inner">
        <div className="section-head">
          <div>
            <p className="ops-kicker">Kalakriti / Administration</p>
            <h1>Store dashboard</h1>
          </div>
          <div className="action-row">
            <SignOut />
            <button
              className="solid"
              onClick={() => {
                navigate("Products");
                setEditor(null);
              }}
            >
              <Plus size={17} /> Add item
            </button>
          </div>
        </div>
        <nav className="ops-nav" aria-label="Dashboard sections">
          {sections.map(([name, Icon]) => (
            <button
              key={name}
              aria-current={tab === name ? "page" : undefined}
              onClick={() => navigate(name)}
            >
              <Icon size={16} />
              {name}
            </button>
          ))}
        </nav>
        {user.temporary_until && (
          <div className="ops-note">
            Your temporary login expires at midnight India time.{" "}
            <button onClick={() => navigate("Settings")}>
              Set your password
            </button>
          </div>
        )}
        {error && (
          <p role="alert">
            {error}{" "}
            <button
              onClick={() => {
                setError("");
                setRevision((v) => v + 1);
              }}
            >
              Refresh
            </button>
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        {!data ? (
          <p>Loading store records…</p>
        ) : (
          <>
            {tab === "Overview" && (
              <>
                <div className="metrics">
                  {[
                    ["Orders", data.metrics.orders, "Orders"],
                    ["Awaiting fulfillment", data.metrics.pending, "Orders"],
                    ["In transit", data.metrics.transit, "Orders"],
                    ["Buyers", data.metrics.buyers, "Orders"],
                    [
                      "Units on hand",
                      data.products.reduce((sum, p) => sum + (p.stock ?? 0), 0),
                      "Inventory",
                    ],
                    ["Order value", money(data.metrics.value), "Orders"],
                  ].map(([label, value, target]) => (
                    <button
                      key={label}
                      onClick={() => navigate(target as Section)}
                    >
                      <span>{label}</span>
                      <strong>{value}</strong>
                      {label === "Units on hand" && unknown > 0 && (
                        <small>{unknown} items not counted</small>
                      )}
                    </button>
                  ))}
                </div>
                <Fulfillment
                  compact
                  onSaved={() => saved("Shipment updated.")}
                />
              </>
            )}
            {(tab === "Products" || tab === "Inventory") &&
              (editor !== undefined ? (
                <ProductEditor
                  product={editor ?? undefined}
                  collections={data.collections}
                  onClose={() => setEditor(undefined)}
                  onSaved={() => {
                    setEditor(undefined);
                    saved("Item saved to the storefront.");
                  }}
                />
              ) : (
                <section className="ops-panel">
                  <div className="section-head">
                    <h2>
                      {tab === "Products" ? "Product catalog" : "Inventory"}
                    </h2>
                    <span>{filtered?.length} items</span>
                  </div>
                  <div className="action-row">
                    <input
                      type="search"
                      placeholder="Find a product"
                      aria-label="Find a product"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <select
                      aria-label="Collection"
                      value={group}
                      onChange={(e) => setGroup(e.target.value)}
                    >
                      <option value="">All collections</option>
                      {data.collections.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {tab === "Inventory" && (
                      <select
                        aria-label="Stock level"
                        value={stockFilter}
                        onChange={(e) => setStockFilter(e.target.value)}
                      >
                        <option value="">All stock levels</option>
                        <option value="low">5 units or fewer</option>
                        <option value="unknown">Not counted</option>
                      </select>
                    )}
                  </div>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>On hand</th>
                          <th>Units ordered</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered?.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <div className="product-cell">
                                <img src={p.images[0]} alt="" />
                                <div>
                                  <strong>{p.name}</strong>
                                  <small>
                                    {data.collections
                                      .filter((c) => p.tags.includes(c.slug))
                                      .map((c) => c.name)
                                      .join(" · ")}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td>{money(p.price)}</td>
                            <td>{p.stock ?? "Not counted"}</td>
                            <td>{sold.get(p.id) ?? 0}</td>
                            <td>
                              <div className="action-row">
                                <button
                                  onClick={() => {
                                    setEditor(p);
                                    setNotice("");
                                  }}
                                >
                                  Edit
                                </button>
                                {tab === "Products" && (
                                  <button
                                    disabled={busy}
                                    aria-label={"Remove " + p.name}
                                    onClick={async () => {
                                      if (
                                        !confirm(
                                          "Remove " +
                                            p.name +
                                            " from the storefront? Past orders will keep their item details.",
                                        )
                                      )
                                        return;
                                      setBusy(true);
                                      try {
                                        await api("archive", {
                                          id: p.id,
                                          version: p.version,
                                        });
                                        saved(
                                          "Item removed from the storefront.",
                                        );
                                      } catch (e) {
                                        setError((e as Error).message);
                                      } finally {
                                        setBusy(false);
                                      }
                                    }}
                                  >
                                    <Archive size={15} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {!filtered?.length && <p>No matching products.</p>}
                </section>
              ))}
            {tab === "Categories" && (
              <section className="ops-panel">
                <h2>Categories</h2>
                <form
                  className="action-row"
                  key={editGroup?.slug ?? "new"}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    setBusy(true);
                    try {
                      await api("collection", {
                        name: new FormData(form).get("name"),
                        slug: editGroup?.slug,
                        previous: editGroup?.name,
                      });
                      form.reset();
                      setEditGroup(null);
                      saved("Category saved.");
                    } catch (err) {
                      setError((err as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  <label>
                    {editGroup ? "Edit category" : "New category"}
                    <input
                      name="name"
                      required
                      maxLength={80}
                      defaultValue={editGroup?.name}
                      placeholder="Category name"
                    />
                  </label>
                  <button className="solid" disabled={busy}>
                    {editGroup ? "Save name" : "Add category"}
                  </button>
                  {editGroup && (
                    <button type="button" onClick={() => setEditGroup(null)}>
                      Cancel
                    </button>
                  )}
                </form>
                <div className="collections-list">
                  {data.collections.map((c) => (
                    <div className="category-actions" key={c.slug}>
                      <button
                        aria-label={"Edit " + c.name}
                        onClick={() => {
                          setEditGroup(c);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        <strong>{c.name}</strong>
                        <small>
                          {
                            data.products.filter((p) => p.tags.includes(c.slug))
                              .length
                          }{" "}
                          items · Edit
                        </small>
                      </button>
                      <button
                        disabled={busy}
                        onClick={async () => {
                          if (
                            !confirm(
                              "Remove “" +
                                c.name +
                                "” from the storefront? Its products will stay in All Products.",
                            )
                          )
                            return;
                          setBusy(true);
                          try {
                            await api("remove-category", {
                              slug: c.slug,
                              previous: c.name,
                            });
                            if (editGroup?.slug === c.slug) setEditGroup(null);
                            saved("Category removed.");
                          } catch (err) {
                            setError((err as Error).message);
                          } finally {
                            setBusy(false);
                          }
                        }}
                        aria-label={"Remove " + c.name}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {tab === "Orders" && (
              <Fulfillment onSaved={() => saved("Shipment updated.")} />
            )}
            {tab === "Settings" && (
              <div className="settings-grid">
                <section className="ops-panel">
                  <h2>Change your password</h2>
                  <Credentials
                    onDone={() => setUser({ ...user, temporary_until: null })}
                  />
                </section>
                <section className="ops-panel">
                  <h2>Add an administrator</h2>
                  <Credentials adminCreation />
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
