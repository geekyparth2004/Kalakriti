# Kalakriti storefront

Kalakriti is an Indian home décor storefront built with React, Vinext and a Cloudflare Worker. It includes 24 sample products, collection and search pages, a shopping bag, gift packaging, guest cash-on-delivery checkout, order lookup, and enquiry forms.

## Run locally

Use Node.js 22.13 or later. From this directory, install the locked dependencies and build the site.

```sh
npm run install:ci
npm run build
```

Initialize a new local database once. Apply both migrations in order and then import the starter catalog.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_storefront.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_management.sql
node --experimental-strip-types scripts/catalog-seed.mjs > .sites-runtime/catalog.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file .sites-runtime/catalog.sql
```

Run `npm start` and open the local address printed by Wrangler. Orders survive a restart in `.wrangler/state`. Keep that directory private. Rebuild after editing the storefront. Run `node node_modules/typescript/bin/tsc --noEmit` to check types.

## Catalog and orders

- `lib/catalog.ts` contains the seed products and original navigation structure. D1 is the live catalog. `public/images/` holds the original generated catalog and campaign imagery.
- `lib/pages.ts` contains customer information and journal articles. Storefront components are in `components/shop/`.
- The Worker reads prices from the server catalog. A checkout retry with the same key and details returns its first order reference. Customers can retrieve an order with that reference and their email.
- The D1 binding is named `DB`. The `orders` table stores each order’s delivery details, line items, total in rupees and status. The `inquiries` and `subscribers` tables store the respective form submissions.
- The site accepts cash-on-delivery orders for India with delivery included. Online payments, carrier dispatch and outgoing email require separate merchant integrations.
- Replace sample products and prices, confirm fulfilment arrangements, and review shipping, return and contact information with the merchant before opening customer access.

## Hosted build

The Sites manifest in `.openai/hosting.json` declares the Worker and database binding. The build includes the schema in `dist/.openai/drizzle/` for the hosted migration. Local and hosted orders use separate databases.

For Cloudflare Workers Builds, set the production root to `storefront`, the build variable `KALAKRITI_PRODUCTION=1`, the build command to `npm run build`, and the deploy command to `npx wrangler deploy`. The production Worker binds D1 as `DB` and the private product photo bucket as `PHOTOS`. Running `npx wrangler deploy` by itself from a clean checkout fails because that generated config and the static assets do not exist until after the build.

## Store management

Customers use `/account` to register and view orders placed while signed in. Guest orders remain available by reference and checkout email. Administrators use `/admin` to manage products, opening counts, collections, orders, and carrier tracking. Each accepted order reduces counted stock exactly once. Uncounted products remain available until an administrator records a quantity.

For a fresh database, run 'node scripts/prepare-admin.mjs .sites-runtime/first-admin' from the storefront directory, then apply the generated bootstrap.sql to that database. The private admin-setup.txt enables the temporary login until midnight India time. Change the password in Settings. If the temporary login expires first, the owner can use the setup code on the admin login page for seven more days. Changing the owner password invalidates the code. Add other administrators through Settings.
