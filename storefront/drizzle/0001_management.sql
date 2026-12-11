CREATE TABLE accounts (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, login TEXT NOT NULL UNIQUE COLLATE NOCASE,
 role TEXT NOT NULL CHECK(role IN ('admin','customer')), salt TEXT NOT NULL, verifier TEXT NOT NULL,
 setup_hash TEXT, temporary_until INTEGER
);
CREATE TABLE sessions (token TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), expires INTEGER NOT NULL);
CREATE INDEX session_owner ON sessions(account_id);
CREATE TABLE auth_limits (key TEXT PRIMARY KEY, attempts INTEGER NOT NULL, until_ms INTEGER NOT NULL);
CREATE TABLE collections (slug TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE products (
 id TEXT PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, heading TEXT NOT NULL DEFAULT '', price INTEGER NOT NULL CHECK(price > 0),
 material TEXT NOT NULL, description TEXT NOT NULL, tags TEXT NOT NULL, images TEXT NOT NULL,
 stock INTEGER CHECK(stock >= 0), active INTEGER NOT NULL DEFAULT 1, version INTEGER NOT NULL DEFAULT 1
);
ALTER TABLE orders ADD COLUMN account_id TEXT REFERENCES accounts(id);
ALTER TABLE orders ADD COLUMN tracked INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN carrier TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN tracking TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN version INTEGER NOT NULL DEFAULT 1;
CREATE INDEX orders_by_account ON orders(account_id,created_at);
CREATE TRIGGER order_inventory AFTER INSERT ON orders WHEN NEW.tracked=1 BEGIN
 SELECT CASE WHEN EXISTS(
   SELECT 1 FROM json_each(NEW.lines_json) l LEFT JOIN products p ON p.id=json_extract(l.value,'$.id')
   WHERE p.id IS NULL OR p.active=0 OR p.price<>json_extract(l.value,'$.price')
 ) THEN RAISE(ABORT,'catalog changed') END;
 UPDATE products SET stock=stock-(SELECT sum(json_extract(l.value,'$.qty')) FROM json_each(NEW.lines_json) l WHERE json_extract(l.value,'$.id')=products.id),
 version=version+1 WHERE stock IS NOT NULL AND id IN (SELECT json_extract(value,'$.id') FROM json_each(NEW.lines_json));
END;
