import { env } from "cloudflare:workers";
import { cache } from "react";
import { type Product, type Menu, menus } from "./catalog";
export const bindings = () => env as unknown as Cloudflare.Env;
export type Collection = { slug: string; name: string };
export type LiveProduct = Product & {
  slug: string;
  heading: string;
  images: string[];
  stock: number | null;
  version: number;
};
export type Catalog = {
  products: LiveProduct[];
  collections: Collection[];
  menus: Menu[];
};
export const readCatalog = cache(async (): Promise<Catalog> => {
  const [items, groups] = await bindings().DB.batch<Record<string, unknown>>([
    bindings().DB.prepare(
      "SELECT id,slug,name,heading,price,material,description,tags,images,stock,version FROM products WHERE active=1 ORDER BY rowid",
    ),
    bindings().DB.prepare("SELECT slug,name FROM collections ORDER BY rowid"),
  ]);
  const collections = groups.results as Collection[];
  const names = new Map(collections.map((c) => [c.slug, c.name]));
  const navigation: Menu[] = menus
    .filter((m) => names.has(m.slug))
    .map((m) => ({
      ...m,
      name: names.get(m.slug)!,
      children: m.children
        ?.filter((c) => names.has(c[1]))
        .map(([, s]) => [names.get(s)!, s]),
    }));
  const known = new Set(
    navigation.flatMap((m) => [m.slug, ...(m.children ?? []).map((c) => c[1])]),
  );
  return {
    products: items.results.map(
      (r) =>
        ({
          ...r,
          tags: JSON.parse(String(r.tags)),
          images: JSON.parse(String(r.images)),
        }) as LiveProduct,
    ),
    collections,
    menus: [...navigation, ...collections.filter((c) => !known.has(c.slug))],
  };
});
