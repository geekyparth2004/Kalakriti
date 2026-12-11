The home and catch-all routes cover shopping, editorial pages, checkout and guest order lookup.

## app\page.tsx
\`\`\`
import { HomePage } from "@/components/shop/HomePage";
export default function Home() {
  return <HomePage />;
}

\`\`\`
## app\[...slug]\page.tsx
\`\`\`
import {readCatalog,type Catalog} from "@/lib/live-catalog";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  productUrl,
  inCollection,
  findProducts,
  photo,
} from "@/lib/catalog";
import { pages, articles } from "@/lib/pages";
import { Bag, Listing, ProductDetail } from "@/components/shop/Shopping";
import { Checkout, Orders, Inquiry } from "@/components/shop/Checkout";

type Props = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ q?: string | string[] }>;
};
function titleOf(slug: string[], {products,collections}:Catalog) {
  const collectionNames=Object.fromEntries([["all","All Products"],...collections.map(c=>[c.slug,c.name])]);
  const [kind, id, article] = slug;
  if (
    kind === "collections" &&
    slug.length === 2 &&
    Object.hasOwn(collectionNames, id)
  )
    return collectionNames[id];
  if (kind === "products" && slug.length === 2)
    return products.find((p) => productUrl(p) === "/" + slug.join("/"))?.name;
  if (kind === "pages" && slug.length === 2)
    return Object.hasOwn(pages, id) ? pages[id].title : undefined;
  if (kind === "blogs" && id === "journal")
    return slug.length === 2
      ? "Journal"
      : articles.find((a) => a.slug === article)?.title;
  return slug.length === 1
    ? (
        {
          cart: "Shopping bag",
          checkout: "Checkout",
          account: "My orders",
          search: "Search",
        } as Record<string, string>
      )[kind]
    : undefined;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: (titleOf(slug,await readCatalog()) || "Page not found") + " | Kalakriti" };
}
export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params,
    [kind, id, article] = slug;
  if (!titleOf(slug,await readCatalog()) || slug.length > 3) notFound();
  if (kind === "collections")
    return <Listing name={titleOf(slug,catalog)!} items={inCollection(id,products)} />;
  if (kind === "products")
    return (
      <ProductDetail
        p={products.find((p) => productUrl(p) === "/" + slug.join("/"))!}
      />
    );
  if (kind === "search") {
    const params = await searchParams;
    const q = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
    return (
      <Listing
        name={q ? "Search results for “" + q + "”" : "Search products"}
        items={findProducts(q,products)}
        query={q}
      />
    );
  }
  if (kind === "cart")
    return (
      <main className="wrap cart-page">
        <Bag full />
      </main>
    );
  if (kind === "checkout") return <Checkout />;
  if (kind === "account") return <Orders />;
  if (kind === "blogs") {
    const a = articles.find((a) => a.slug === article);
    return a ? (
      <main className="narrow story">
        <p className="crumb">
          <a href="/blogs/journal">Journal</a>
        </p>
        <h1>{a.title}</h1>
        <img src={photo(a.image)} alt={a.title} />
        {a.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <a className="text-link" href="/blogs/journal">
          Back to journal
        </a>
      </main>
    ) : (
      <main className="wrap section journal">
        <h1>Journal</h1>
        <div className="journal-grid">
          {articles.map((a) => (
            <a href={"/blogs/journal/" + a.slug} key={a.slug}>
              <img src={photo(a.image)} alt="" />
              <h2>{a.title}</h2>
            </a>
          ))}
        </div>
      </main>
    );
  }
  if (kind === "pages") {
    const page = pages[id],
      form = ["contact", "bulk-order", "corporate-gifting"].includes(id);
    return (
      <main className="narrow info-page">
        <p className="crumb">
          <a href="/">Home</a> / {page.title}
        </p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        {page.sections?.map(([title, copy]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </section>
        ))}
        {form ? (
          <Inquiry kind={id} />
        ) : (
          <a href="/pages/contact" className="text-link">
            Contact Kalakriti
          </a>
        )}
      </main>
    );
  }
  notFound();
}

\`\`\`