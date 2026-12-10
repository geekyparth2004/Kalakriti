# Kalakriti storefront

Kalakriti is an Indian home décor storefront built with React, Vinext and a Cloudflare Worker. It includes 24 sample products, collection and search pages, a shopping bag, gift packaging, guest cash-on-delivery checkout, order lookup, and enquiry forms.

## Run locally

Use Node.js 22.13 or later. From this directory, install the locked dependencies and build the site.

```sh
npm run install:ci
npm run build
```

Initialize a new local orders database once.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_storefront.sql
```

Run `npm start` and open the local address printed by Wrangler. Orders survive a restart in `.wrangler/state`. Keep that directory private. Rebuild after editing the storefront. Run `node node_modules/typescript/bin/tsc --noEmit` to check types.

## Catalog and orders

- `lib/catalog.ts` defines the products, INR prices and navigation. `public/images/` holds the original generated catalog and campaign imagery.
- `lib/pages.ts` contains customer information and journal articles. Storefront components are in `components/shop/`.
- The Worker reads prices from the server catalog. A checkout retry with the same key and details returns its first order reference. Customers can retrieve an order with that reference and their email.
- The D1 binding is named `DB`. The `orders` table stores each order’s delivery details, line items, total in rupees and status. The `inquiries` and `subscribers` tables store the respective form submissions.
- The site accepts cash-on-delivery orders for India with delivery included. Online payments, carrier dispatch and outgoing email require separate merchant integrations.
- Replace sample products and prices, confirm fulfilment arrangements, and review shipping, return and contact information with the merchant before opening customer access.

## Hosted build

The Sites manifest in `.openai/hosting.json` declares the Worker and database binding. The build includes the schema in `dist/.openai/drizzle/` for the hosted migration. Local and hosted orders use separate databases.

For Cloudflare Workers Builds, set the project root to `storefront` and the deploy command to `npm run deploy` (leave the build command empty). This command builds the app before running Wrangler, which then uses the generated deployment config. Running `npx wrangler deploy` by itself from a clean checkout fails because that generated config and the static assets do not exist until after the build.
