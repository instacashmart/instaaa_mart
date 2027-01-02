# Catalog pricing

## One-time switch

1. Back up the current Firestore rules. Add the new `match /priceBooks/{category}` block from `firestore.rules` inside the existing documents match and publish. Keep the existing quote validator for this step.
2. Sign in to the updated web admin dashboard to initialize an empty catalog automatically. For a manual import or Android 1.14, open the dashboard. Choose **Models & prices → Import current prices**. Wait for **Live catalog prices**. The importer reads published model overrides and creates only missing category documents in one transaction. Avoid changing prices during setup.
3. Deploy the updated website. Then publish the final `firestore.rules`, preserving any independent console changes. Confirm a normal order and a resale variant order before editing live prices. Publishing the final rules before the import blocks priced orders.
4. Use the updated dashboard for all price edits. Older editors only change model metadata. If a customer submits a stale amount Firestore rejects it. Refresh the quote to continue. Existing orders retain their recorded prices.

## Data

Public `priceBooks/{category}` documents hold numeric prices and pricing mode by brand and model. Never store personal or private information there. Each device includes a map of RAM and storage combinations. A blank pair uses `|`. Vehicle prices are reference values. Only admins can write. Photos and series remain in `sellModels`. Saves use a transaction and compare the revision of the individual model. Undo on a built-in model restores bundled defaults.

The existing pricing formulas and fault deductions remain in the app. The rules validate the selected catalog amount, pricing mode and offer caps, not each individual fault. The bundled catalog supplies initial prices and offline fallback. New models can be added from the dashboard under existing brands. New brand definitions and new device types still require catalog support.

## Verification

Run `node tests/catalog-checks.cjs` and `node tests/price-books.cjs` from the app directory. With a disposable Firestore emulator running on 127.0.0.1 port 8739 for demo-icm using the final rules, run `node tests/price-books.cjs --emulator`. The emulator test modifies sample prices and creates test orders.
