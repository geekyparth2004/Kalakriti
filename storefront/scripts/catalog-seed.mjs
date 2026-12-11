// Run with Node 24. Output is the repeatable data portion of the catalog migration.
import {
  products,
  collectionNames,
  productUrl,
  photo,
} from "../lib/catalog.ts";
const sql = (value) => "'" + String(value).replaceAll("'", "''") + "'";
for (const [slug, name] of Object.entries(collectionNames)) {
  if (slug !== "all")
    console.log(
      "INSERT OR IGNORE INTO collections(slug,name) VALUES(" +
        [slug, name].map(sql) +
        ");",
    );
}
for (const p of products) {
  console.log(
    "INSERT OR IGNORE INTO products(id,slug,name,price,material,description,tags,images) VALUES(" +
      [
        p.id,
        productUrl(p).split("/").pop(),
        p.name,
        p.price,
        p.material,
        p.description,
        JSON.stringify(p.tags),
        JSON.stringify([photo(p.id)]),
      ].map(sql) +
      ");",
  );
}
