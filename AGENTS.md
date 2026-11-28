# ShopLedger repository guidance

## Project facts

- This is a Node.js application using CommonJS modules, Express 4, and `body-parser`.
- `server.js` serves `public/`, mounts the API routers, and serves the printable HTML invoice route.
- The browser UI is in `public/index.html`, `public/js/app.js`, and `public/css/style.css`.
- API handlers live in `routes/`: products and coupons, orders, customers and settlements, and reports.
- Business logic lives in `lib/`: inventory, orders, pricing, tax, coupons, ledger, reports, invoice rendering, date helpers, and JSON storage.
- `config.js` holds the port, shop settings, GST/HSN slabs, inventory defaults, and coupon definitions.
- `lib/store.js` reads and writes `data/db.json` synchronously. The file path is hard-coded.
- Dates in the sample data and order model use `DD/MM/YYYY`; date filters also accept `YYYY-MM-DD`.

## Commands

- `npm start` runs `node server.js` and starts the local web server.
- `npm test` runs Node's built-in test runner (`node --test`).
- Tests should use in-memory fixtures; they must not call `lib/store.js` or access `data/db.json`.

## Change rules

- Read the relevant route and library code before editing.
- Add characterization or regression coverage before changing behavior when practical.
- Keep a ticket within its relevant feature/module and make the smallest working change.
- Never run tests against or write to `data/db.json`.
- Do not add dependencies for workshop fixes; prefer Node's built-in APIs.
- Review the final diff and working-tree status. Preserve unrelated and untracked user files.

## Module map

- `lib/inventory.js`: sellable-stock calculation, stock checks and movements, inventory summary.
- `lib/orders.js`: order creation, lookup, cancellation, filtering, and sorting.
- `lib/pricing.js`, `lib/tax.js`, `lib/coupons.js`: totals, GST rates/splits, coupon validation and discounts.
- `lib/ledger.js`: customer Khata balances, order debits/reversals, and settlements.
- `lib/reports.js`: dashboard aggregates and invoice-versus-ledger reconciliation.
- `lib/invoice.js`: invoice figure calculation and printable HTML.
- `lib/dates.js`: local date formatting and date-key normalization.
- `lib/store.js`: JSON persistence and audit-log updates.
