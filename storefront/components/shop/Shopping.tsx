"use client";
import { useEffect, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  Search,
  SlidersHorizontal,
  Grid2X2,
  Grid3X3,
  ChevronDown,
} from "lucide-react";
import {
  type Product,
  money,
  productUrl,
  photo,
  linePrice,
  findProducts,
  giftFee,
  collectionUrl,
} from "@/lib/catalog";
import { useShop, Overlay } from "./Store";
export function ProductCard({ p }: { p: Product }) {
  const { add } = useShop();
  return (
    <article className="product-card">
      <div className="card-photo">
        <a href={productUrl(p)} aria-label={p.name}>
          <img
            src={p.images?.[0] ?? photo(p.id)}
            alt={p.name}
            loading="lazy"
            width="510"
            height="510"
          />
        </a>
        {p.tags.includes("new-arrivals") && (
          <span className="new-label">New</span>
        )}
        <button
          className="quick-add"
          disabled={p.stock === 0}
          onClick={() => add(p.id)}
          aria-label={"Add " + p.name + " to bag"}
        >
          <Plus size={17} />
          <span>{p.stock === 0 ? "Sold out" : "Add to bag"}</span>
        </button>
      </div>
      <a className="card-name" href={productUrl(p)}>
        {p.name}
      </a>
      <span className="price">{money(p.price)}</span>
    </article>
  );
}
export function Grid({ items }: { items: Product[] }) {
  return (
    <div className="product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}
export function Stepper({
  qty,
  change,
}: {
  qty: number;
  change: (n: number) => void;
}) {
  return (
    <div className="stepper">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={qty <= 1}
        onClick={() => change(qty - 1)}
      >
        <Minus size={14} />
      </button>
      <span aria-live="polite">{qty}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={qty >= 20}
        onClick={() => change(qty + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
export function Bag({ full = false }: { full?: boolean }) {
  const {
    byId: productById,
    catalog: { products },
  } = useShop();
  const { lines, quantity, open, ready } = useShop(),
    count = lines.reduce((n, l) => n + l.qty, 0);
  if (!ready)
    return (
      <p className="padded" role="status">
        Loading your bag…
      </p>
    );
  return (
    <div className="bag">
      <div className="drawer-head">
        <h2>
          Shopping bag <small>({count})</small>
        </h2>
        {!full && (
          <button
            className="icon"
            aria-label="Close bag"
            onClick={() => open(null)}
          >
            <X />
          </button>
        )}
      </div>
      {lines.length === 0 ? (
        <div className="empty">
          <ShoppingBag size={40} strokeWidth={1} />
          <h3>Your bag is empty</h3>
          <a href="/collections/all" className="solid">
            Continue shopping
          </a>
        </div>
      ) : (
        <>
          <ul className="bag-lines">
            {lines.map((l) => {
              const p = productById.get(l.id)!;
              return (
                <li key={l.id + String(l.gift)}>
                  <a href={productUrl(p)}>
                    <img
                      src={p.images?.[0] ?? photo(p.id)}
                      alt={p.name}
                      width="84"
                      height="96"
                    />
                  </a>
                  <div>
                    <a href={productUrl(p)}>{p.name}</a>
                    <small>
                      {p.material}
                      {l.gift ? " · Gift box" : ""}
                    </small>
                    <Stepper
                      qty={l.qty}
                      change={(q) => quantity(l.id, l.gift, q)}
                    />
                  </div>
                  <div className="line-end">
                    <strong>{money(linePrice(l, productById))}</strong>
                    <button
                      className="icon"
                      aria-label={"Remove " + p.name}
                      onClick={() => quantity(l.id, l.gift, 0)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="bag-total">
            <p>
              <strong>Subtotal</strong>
              <strong>
                {money(
                  lines.reduce((s, l) => s + linePrice(l, productById), 0),
                )}
              </strong>
            </p>
            <small>Standard delivery included within India.</small>
            <a className="solid" href="/checkout">
              Checkout
            </a>
            {!full && (
              <a className="text-link" href="/cart">
                View shopping bag
              </a>
            )}
          </div>
        </>
      )}
      {!lines.length && (
        <div className="suggested">
          <h3>You might like</h3>
          <Grid items={products.slice(0, 2)} />
        </div>
      )}
    </div>
  );
}
export function SearchPanel() {
  const {
    catalog: { products },
  } = useShop();
  const { open } = useShop(),
    [q, setQ] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("kalakriti.search") || "[]",
      );
      if (Array.isArray(saved))
        setRecent(saved.filter((v) => typeof v === "string").slice(0, 5));
    } catch {}
  }, []);
  function remember() {
    const term = q.trim().slice(0, 120);
    if (term)
      try {
        localStorage.setItem(
          "kalakriti.search",
          JSON.stringify(
            [term, ...recent.filter((v) => v !== term)].slice(0, 5),
          ),
        );
      } catch {}
  }
  const hits = q.trim()
    ? findProducts(q, products).slice(0, 6)
    : products.slice(0, 4);
  return (
    <Overlay
      label="Search the store"
      onClose={() => open(null)}
      className="search-panel"
    >
      <div className="drawer-head">
        <h2>Search Kalakriti</h2>
        <button
          aria-label="Close search"
          className="icon"
          onClick={() => open(null)}
        >
          <X />
        </button>
      </div>
      <form action="/search" className="search-form" onSubmit={remember}>
        <Search size={20} />
        <input
          autoFocus
          name="q"
          placeholder="Search for idols, decor, gifts…"
          aria-label="Search products"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {!q && recent.length > 0 && (
        <>
          <h3>Recent searches</h3>
          <div className="recent-searches">
            {recent.map((term) => (
              <a key={term} href={"/search?q=" + encodeURIComponent(term)}>
                {term}
              </a>
            ))}
            <button
              className="text-link"
              onClick={() => {
                setRecent([]);
                try {
                  localStorage.removeItem("kalakriti.search");
                } catch {}
              }}
            >
              Clear
            </button>
          </div>
        </>
      )}
      <h3>{q ? "Matching products" : "Discover the collection"}</h3>
      <div className="suggest-list">
        {hits.map((p) => (
          <a key={p.id} href={productUrl(p)}>
            <img src={p.images?.[0] ?? photo(p.id)} alt="" />
            <span>
              {p.name}
              <small>{money(p.price)}</small>
            </span>
          </a>
        ))}
      </div>
      {hits.length === 0 && (
        <p>No products found. Try a material or a category.</p>
      )}
    </Overlay>
  );
}
export function Listing({
  name,
  items,
  query,
}: {
  name: string;
  items: Product[];
  query?: string;
}) {
  const [sort, setSort] = useState("featured"),
    [material, setMaterial] = useState(""),
    [max, setMax] = useState(""),
    [filters, setFilters] = useState(false),
    [dense, setDense] = useState(false);
  const filtered = items.filter(
    (p) =>
      (!material || p.material === material) &&
      (!max || p.price <= Number(max)),
  );
  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  return (
    <main className="wrap listing">
      <p className="crumb">
        <a href="/">Home</a> / {query !== undefined ? "Search" : name}
      </p>
      <h1>{name}</h1>
      {query !== undefined && (
        <form className="search-form inline" action="/search">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search products"
            name="q"
            defaultValue={query}
          />
          <button>Search</button>
        </form>
      )}
      <div className="listing-tools">
        <button
          className="filter-toggle"
          aria-expanded={filters}
          onClick={() => setFilters(!filters)}
        >
          <SlidersHorizontal size={16} />
          Filter{material || max ? " •" : ""}
        </button>
        <span aria-live="polite">{filtered.length} products</span>
        <label className="sort">
          Sort by{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
            <option value="name">Alphabetical, A–Z</option>
          </select>
        </label>
        <button
          className="icon density"
          aria-label="Change grid density"
          aria-pressed={dense}
          onClick={() => setDense(!dense)}
        >
          {dense ? <Grid2X2 /> : <Grid3X3 />}
        </button>
      </div>
      {filters && (
        <div className="filters">
          <label>
            Material
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            >
              <option value="">All materials</option>
              {Array.from(new Set(items.map((p) => p.material)))
                .sort()
                .map((v) => (
                  <option key={v}>{v}</option>
                ))}
            </select>
          </label>
          <label>
            Maximum price
            <select value={max} onChange={(e) => setMax(e.target.value)}>
              <option value="">Any price</option>
              {[1000, 2000, 3000, 4000].map((v) => (
                <option value={v} key={v}>
                  {money(v)}
                </option>
              ))}
            </select>
          </label>
          <button
            className="text-link"
            onClick={() => {
              setMaterial("");
              setMax("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {filtered.length ? (
        <div className={dense ? "dense-grid" : ""}>
          <Grid items={filtered} />
        </div>
      ) : (
        <div className="empty">
          <h2>
            {items.length ? "No matches for these filters" : "No pieces found"}
          </h2>
          <a href="/collections/all" className="text-link">
            Browse all products
          </a>
        </div>
      )}
    </main>
  );
}
export function ProductDetail({ p }: { p: Product }) {
  const { add } = useShop(),
    [qty, setQty] = useState(1),
    [gift, setGift] = useState(false),
    [zoom, setZoom] = useState(false);
  const {
    catalog: { products },
  } = useShop();
  const [selected, setSelected] = useState(0);
  const images = p.images?.length ? p.images : [photo(p.id)];
  const related = products
    .filter((v) => v.id !== p.id && v.tags.some((t) => p.tags.includes(t)))
    .sort(
      (a, b) =>
        Number(b.tags[0] === p.tags[0]) - Number(a.tags[0] === p.tags[0]),
    )
    .slice(0, 4);
  return (
    <main className="wrap detail">
      <p className="crumb">
        <a href="/">Home</a> /{" "}
        <a href={collectionUrl(p.tags[0] ?? "all")}>Collection</a> / {p.name}
      </p>
      <div className="detail-cols">
        <div>
          <button
            className="detail-photo"
            aria-label={"Enlarge photo of " + p.name}
            onClick={() => setZoom(true)}
          >
            <img src={images[selected]} alt={p.name} />
            <span>
              <Plus size={20} />
            </span>
          </button>
          {images.length > 1 && (
            <div className="photo-strip">
              {images.map((url, i) => (
                <button
                  key={i}
                  aria-label={"View photo " + (i + 1)}
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                >
                  <img src={url} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-info">
          <a className="overline" href="/collections/all">
            Kalakriti
          </a>
          <h1>{p.name}</h1>
          <p className="detail-price">{money(p.price)}</p>
          <small>Inclusive of taxes</small>
          <hr />
          {p.heading && <h2>{p.heading}</h2>}
          <p>{p.description}</p>
          {p.stock != null && (
            <p>{p.stock === 0 ? "Sold out" : p.stock + " available"}</p>
          )}
          <p className="finish">
            Material <strong>{p.material}</strong>
          </p>
          <div className="qty-field">
            <span>Quantity</span>
            <Stepper qty={qty} change={setQty} />
          </div>
          <label className="gift">
            <input
              type="checkbox"
              checked={gift}
              onChange={(e) => setGift(e.target.checked)}
            />{" "}
            Add a gift box (+{money(giftFee)} per item)
          </label>
          <div className="buy-buttons">
            <button
              className="outline"
              disabled={p.stock != null && p.stock < qty}
              onClick={() => add(p.id, qty, gift)}
            >
              Add to bag
            </button>
            <button
              className="solid"
              disabled={p.stock != null && p.stock < qty}
              onClick={() => {
                add(p.id, qty, gift, false);
                location.assign("/checkout");
              }}
            >
              Buy it now
            </button>
          </div>
          <details open>
            <summary>
              Product details <ChevronDown size={16} />
            </summary>
            <p>
              {p.name} · {p.material}. Includes one{" "}
              {["bookends", "tumblers"].includes(p.id)
                ? "matched pair"
                : p.id === "thali"
                  ? "set"
                  : "piece"}
              .
            </p>
          </details>
          <details>
            <summary>
              Care <ChevronDown size={16} />
            </summary>
            <p>
              Dust with a soft cloth. Keep decorative finishes dry and avoid
              abrasive cleaners.
            </p>
          </details>
          <details>
            <summary>
              Delivery & returns <ChevronDown size={16} />
            </summary>
            <p>
              Standard delivery within India.{" "}
              <a className="text-link" href="/pages/shipping">
                Delivery information
              </a>{" "}
              ·{" "}
              <a className="text-link" href="/pages/returns">
                Returns
              </a>
            </p>
          </details>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section">
          <h2>You might also like</h2>
          <Grid items={related} />
        </section>
      )}
      {zoom && (
        <Overlay
          label={p.name}
          onClose={() => setZoom(false)}
          className="zoom-photo"
        >
          <button
            className="icon"
            onClick={() => setZoom(false)}
            aria-label="Close photo"
          >
            <X />
          </button>
          <img src={images[selected]} alt={p.name} />
        </Overlay>
      )}
    </main>
  );
}
