import { authenticate, field, FormError } from "./account-server";
import { bindings, readCatalog } from "./live-catalog";
import { stages } from "./operations";
const integer = (v: unknown, min: number, max: number) => {
  if (typeof v !== "number" || !Number.isSafeInteger(v) || v < min || v > max)
    throw new FormError("Enter a valid whole number.");
  return v;
};
const changed = (count: number) => {
  if (count !== 1)
    throw new FormError(
      "This record changed. Refresh the dashboard and try again.",
      409,
    );
};
export async function management(
  action: string,
  b: Record<string, unknown>,
  req: Request,
) {
  await authenticate(req, "admin");
  const db = bindings().DB;
  if (action === "dashboard") {
    const [catalog, metrics, sales] = await Promise.all([
      readCatalog(),
      db
        .prepare(
          `SELECT count(*) AS orders,count(DISTINCT lower(json_extract(customer_json,'$.email'))) AS buyers,
   coalesce(sum(total_rupees),0) AS value, count(*) FILTER (WHERE status IN ('Received','Packing')) AS pending,
   count(*) FILTER (WHERE status='Shipped') AS transit FROM orders`,
        )
        .first(),
      db
        .prepare(
          "SELECT json_extract(l.value,'$.id') AS id,sum(json_extract(l.value,'$.qty')) AS sold FROM orders,json_each(lines_json) l GROUP BY 1",
        )
        .all(),
    ]);
    return {
      products: catalog.products,
      collections: catalog.collections,
      metrics,
      sales: sales.results,
    };
  }
  if (action === "orders") {
    const page = integer(b.page, 0, 1000000),
      stage = field(b.stage, 20, false),
      query = field(b.query, 100, false);
    const filter =
      " FROM orders WHERE (?='' OR status=?) AND (?='' OR instr(lower(reference||' '||json_extract(customer_json,'$.name')||' '||json_extract(customer_json,'$.email')||' '||tracking),lower(?))>0)";
    const args = [stage, stage, query, query];
    const [count, list] = await db.batch<Record<string, unknown>>([
      db.prepare("SELECT count(*) AS n" + filter).bind(...args),
      db
        .prepare(
          "SELECT reference,status,total_rupees,customer_json,lines_json,created_at,carrier,tracking,version" +
            filter +
            " ORDER BY rowid DESC LIMIT 25 OFFSET ?",
        )
        .bind(...args, page * 25),
    ]);
    return {
      total: count.results[0].n,
      rows: list.results.map(({ customer_json, lines_json, ...r }) => ({
        ...r,
        customer: JSON.parse(String(customer_json)),
        items: JSON.parse(String(lines_json)),
      })),
    };
  }
  if (action === "shipment") {
    const stage = field(b.status, 20),
      carrier = field(b.carrier, 100, false),
      tracking = field(b.tracking, 120, false);
    if (
      !stages.includes(stage) ||
      (stage === "Shipped" && (!carrier || !tracking))
    )
      throw new FormError("Shipped orders need a carrier and tracking number.");
    const r = await db
      .prepare(
        "UPDATE orders SET status=?,carrier=?,tracking=?,version=version+1 WHERE reference=? AND version=?",
      )
      .bind(
        stage,
        carrier,
        tracking,
        field(b.reference, 24),
        integer(b.version, 1, 2147483647),
      )
      .run();
    changed(r.meta.changes);
    return { ok: true };
  }
  if (action === "remove-category") {
    const slug = field(b.slug, 100),
      name = field(b.previous, 80);
    const results = await db.batch([
      db
        .prepare(
          `UPDATE products SET tags=(SELECT json_group_array(value) FROM json_each(products.tags) WHERE value<>?), version=version+1
      WHERE EXISTS (SELECT 1 FROM json_each(products.tags) WHERE value=?) AND EXISTS(SELECT 1 FROM collections WHERE slug=? AND name=?)`,
        )
        .bind(slug, slug, slug, name),
      db
        .prepare("DELETE FROM collections WHERE slug=? AND name=?")
        .bind(slug, name),
    ]);
    changed(results[1].meta.changes);
    return { ok: true };
  }
  if (action === "collection") {
    const name = field(b.name, 80),
      slug = b.slug
        ? field(b.slug, 100)
        : "collection-" + crypto.randomUUID().slice(0, 12);
    if (b.slug)
      changed(
        (
          await db
            .prepare("UPDATE collections SET name=? WHERE slug=? AND name=?")
            .bind(name, slug, field(b.previous, 80))
            .run()
        ).meta.changes,
      );
    else
      await db
        .prepare("INSERT INTO collections VALUES(?,?)")
        .bind(slug, name)
        .run();
    return { ok: true };
  }
  if (action === "archive") {
    changed(
      (
        await db
          .prepare(
            "UPDATE products SET active=0,version=version+1 WHERE id=? AND active=1 AND version=?",
          )
          .bind(field(b.id, 80), integer(b.version, 1, 2147483647))
          .run()
      ).meta.changes,
    );
    return { ok: true };
  }
  if (action === "product") {
    const name = field(b.name, 120),
      heading = field(b.heading, 180, false),
      description = field(b.description, 3000),
      material = field(b.material, 100, false),
      price = integer(b.price, 1, 10000000);
    const stock = b.stock === null ? null : integer(b.stock, 0, 10000000);
    const { collections } = await readCatalog();
    if (
      !Array.isArray(b.tags) ||
      !b.tags.length ||
      b.tags.length > 100 ||
      !b.tags.every((t) => collections.some((c) => c.slug === t))
    )
      throw new FormError("Select at least one existing collection.");
    if (
      !Array.isArray(b.images) ||
      !b.images.length ||
      b.images.length > 10 ||
      !b.images.every(
        (s) =>
          typeof s === "string" &&
          /^\/(images\/[a-z0-9-]+\.webp|media\/[a-f0-9-]{36}\.(jpg|png|webp))$/.test(
            s,
          ),
      )
    )
      throw new FormError("Choose 1 to 10 product photos.");
    const args = [
      name,
      heading,
      description,
      material,
      price,
      stock,
      JSON.stringify([...new Set(b.tags)]),
      JSON.stringify(b.images),
    ];
    if (b.id)
      changed(
        (
          await db
            .prepare(
              "UPDATE products SET name=?,heading=?,description=?,material=?,price=?,stock=?,tags=?,images=?,version=version+1 WHERE id=? AND active=1 AND version=? AND NOT EXISTS(SELECT 1 FROM json_each(?) WHERE value NOT IN (SELECT slug FROM collections))",
            )
            .bind(
              ...args,
              field(b.id, 80),
              integer(b.version, 1, 2147483647),
              JSON.stringify(b.tags),
            )
            .run()
        ).meta.changes,
      );
    else {
      const id = crypto.randomUUID(),
        slug =
          (name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || "product") +
          "-" +
          id.slice(0, 8);
      const inserted = await db
        .prepare(
          "INSERT INTO products(name,heading,description,material,price,stock,tags,images,id,slug) SELECT ?,?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM json_each(?) WHERE value NOT IN (SELECT slug FROM collections))",
        )
        .bind(...args, id, slug, JSON.stringify(b.tags))
        .run();
      changed(inserted.meta.changes);
    }
    return { ok: true };
  }
  throw new FormError("Unknown operation.", 404);
}
