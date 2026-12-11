// Generate a private first-login code and a bootstrap INSERT. Never include the output directory in a deployment.
import { randomBytes, randomUUID, pbkdf2Sync, createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
const dest = process.argv[2];
if (!dest || !/^\.sites-runtime\/[a-z0-9-]+$/.test(dest))
  throw Error("Use a new directory beneath .sites-runtime.");
mkdirSync(dest, { recursive: false });
const code = randomBytes(24).toString("base64url"),
  salt = randomUUID();
const verifier = pbkdf2Sync("admin", salt, 100000, 32, "sha256").toString(
  "hex",
);
const digest = createHash("sha256").update(code).digest("hex");
const day = 86400000,
  offset = (5 * 60 + 30) * 60000;
const until = (Math.floor((Date.now() + offset) / day) + 1) * day - offset;
writeFileSync(
  dest + "/admin-setup.txt",
  "Username: admin\nTemporary password: admin\nPrivate setup code: " +
    code +
    "\nExpires: " +
    new Date(until).toISOString() +
    "\nOpen /admin, then Settings to change your password before expiry.\n",
  { mode: 0o600 },
);
writeFileSync(
  dest + "/bootstrap.sql",
  `INSERT INTO accounts(id,name,login,role,salt,verifier,setup_hash,temporary_until) VALUES('${randomUUID()}','Store administrator','admin','admin','${salt}','${verifier}','${digest}',${until}) ON CONFLICT(login) DO NOTHING;`,
  { mode: 0o600 },
);
