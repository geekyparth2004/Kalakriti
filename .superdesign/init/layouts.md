The storefront shares a two-row shop header, cart drawer and footer.

## app\layout.tsx
\`\`\`
import { readCatalog } from "@/lib/live-catalog";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { ShopProvider } from "@/components/shop/Store";
import { Header, Footer } from "@/components/shop/Shell";
import "./globals.css";
export const metadata: Metadata = {
  title: "Kalakriti | Indian Home Decor, Idols & Kitchenware",
  description:
    "Discover Indian home decor, devotional pieces, brass and copper tableware, and gifts at Kalakriti.",
  icons: { icon: "/favicon.svg" },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body>
        <ShopProvider catalog={await readCatalog()}>
          <Header />
          <div id="content">{children}</div>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}

\`\`\`
## components\shop\Shell.tsx
\`\`\`
"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu as MenuIcon,
  X,
  ChevronDown,
} from "lucide-react";
import { collectionUrl } from "@/lib/catalog";
import { useShop, Overlay, post } from "./Store";
import { Bag, SearchPanel } from "./Shopping";

const brand = <span className="wordmark">Kalakriti</span>;
export function Header() {
  const {catalog:{menus}}=useShop();
  const path = usePathname(),
    home = path === "/";
  const { lines, drawer, open } = useShop(),
    count = lines.reduce((n, l) => n + l.qty, 0);
  const [hover, setHover] = useState(""),
    [mobileGroup, setMobileGroup] = useState("");
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHover("");
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header
        className={"header " + (home ? "over-hero" : "")}
        onMouseLeave={() => setHover("")}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHover("");
        }}
      >
        <div className="head-top">
          <div className="mobile-start">
            <button
              className="icon"
              aria-label="Open menu"
              onClick={() => open("menu")}
            >
              <MenuIcon />
            </button>
            <button
              className="icon"
              aria-label="Search catalog"
              onClick={() => open("search")}
            >
              <Search />
            </button>
          </div>
          <a className="brand" href="/" aria-label="Kalakriti home">
            {brand}
          </a>
          <div className="head-tools">
            <button
              className="icon desktop-search"
              onClick={() => open("search")}
              aria-label="Search products"
            >
              <Search />
            </button>
            <a className="icon" href="/account" aria-label="Log in or open your account">
              <UserRound /><span className="account-link-label">Account</span>
            </a>
            <button
              className="icon bag-icon"
              onClick={() => open("bag")}
              aria-label={"Shopping bag, " + count + " items"}
            >
              <ShoppingBag />
              {count > 0 && <span>{count}</span>}
            </button>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/" onMouseEnter={() => setHover("")}>
            Home
          </a>
          {menus.map((m) => (
            <div
              className="nav-item"
              key={m.slug}
              onMouseEnter={() => setHover(m.slug)}
            >
              <a href={collectionUrl(m.slug)}>{m.name}</a>
              {m.children && (
                <button
                  className="nav-toggle"
                  aria-label={"Show " + m.name + " menu"}
                  aria-expanded={hover === m.slug}
                  onClick={() => setHover(hover === m.slug ? "" : m.slug)}
                >
                  <ChevronDown size={12} />
                </button>
              )}
              {m.children && hover === m.slug && (
                <div className="dropdown">
                  <a href={collectionUrl(m.slug)}>Shop all {m.name}</a>
                  {m.children.map(([n, s]) => (
                    <a href={collectionUrl(s)} key={s}>
                      {n}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </header>
      {drawer === "bag" && (
        <Overlay label="Shopping bag" onClose={() => open(null)}>
          <Bag />
        </Overlay>
      )}
      {drawer === "search" && <SearchPanel />}
      {drawer === "menu" && (
        <Overlay
          label="Main navigation"
          className="mobile-nav"
          onClose={() => open(null)}
        >
          <div className="drawer-head">
            {brand}
            <button
              className="icon"
              aria-label="Close menu"
              onClick={() => open(null)}
            >
              <X />
            </button>
          </div>
          <a href="/">Home</a>
          {menus.map((m) => (
            <div key={m.slug}>
              <div className="mobile-nav-row">
                <a href={collectionUrl(m.slug)}>{m.name}</a>
                {m.children && (
                  <button
                    className="icon"
                    onClick={() =>
                      setMobileGroup(mobileGroup === m.slug ? "" : m.slug)
                    }
                    aria-label={"Toggle " + m.name}
                    aria-expanded={mobileGroup === m.slug}
                  >
                    <ChevronDown size={16} />
                  </button>
                )}
              </div>
              {mobileGroup === m.slug && m.children && (
                <div className="mobile-sub">
                  {m.children.map(([n, s]) => (
                    <a href={collectionUrl(s)} key={s}>
                      {n}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="/account">Account · Log in or sign up</a>
        </Overlay>
      )}
    </>
  );
}
const footerGroups = [
  {
    name: "Quick Links",
    links: [
      ["Return & Refund Policy", "/pages/returns"],
      ["Shipping & Cancellation", "/pages/shipping"],
      ["About Us", "/pages/about"],
      ["Contact", "/pages/contact"],
    ],
  },
  {
    name: "Trending",
    links: [
      ["Decor", "/collections/decor"],
      ["Wall Decor", "/collections/wall-decor"],
      ["Kitchen & Dining", "/collections/kitchen-dining"],
      ["God Idols", "/collections/god-idols"],
      ["Car Dashboard", "/collections/car-idols"],
    ],
  },
  {
    name: "More",
    links: [
      ["Journal", "/blogs/journal"],
      ["Corporate Gifting", "/pages/corporate-gifting"],
      ["Bulk Orders", "/pages/bulk-order"],
      ["Track an Order", "/account"],
    ],
  },
  {
    name: "God Idols",
    links: [
      ["Ganesh Idols", "/collections/ganesh-idols"],
      ["Hanuman Idols", "/collections/hanuman-idols"],
      ["Shiva Idols", "/collections/shiva-idols"],
      ["Saraswati Idols", "/collections/saraswati-idols"],
    ],
  },
];
export function Footer() {
  const [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <footer>
      <div className="foot-inner">
        <div className="foot-grid">
          {footerGroups.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              {g.links.map(([n, url]) => (
                <a href={url} key={n}>
                  {n}
                </a>
              ))}
            </div>
          ))}
          <div className="newsletter">
            <h3>Letters from Kalakriti</h3>
            <p>New collections and seasonal offers, delivered to your inbox.</p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                setBusy(true);
                try {
                  await post("subscribe", {
                    email: new FormData(form).get("email"),
                  });
                  setMsg("You’re on the list.");
                  form.reset();
                } catch (err) {
                  setMsg((err as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                aria-label="Email address"
              />
              <button disabled={busy}>{busy ? "Saving…" : "Sign up"}</button>
            </form>
            <small role="status">{msg}</small>
          </div>
        </div>
        <div className="foot-base">
          <a className="brand" href="/">
            {brand}
          </a>
          <span>© 2026 Kalakriti</span>
          <a href="/pages/privacy">Privacy Policy</a>
          <a href="/pages/terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

\`\`\`