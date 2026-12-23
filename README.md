# The Art of Lines app

Get closer to the Art of Lines warped reality.

The Art of Lines shop as an installable phone app. It runs on GitHub Pages, shows the Shopify catalog, and sends shoppers to the normal Shopify checkout.

## Put it online

1. In this repository, open **Settings > Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. Wait a few minutes. The page then shows the app's web address.

## Change things

| To change | Edit |
|---|---|
| Home screen photos, video and text, discount code, free-shipping amount, artworks, departments, links | `config.js` |
| Colors and type | the first lines of `style.css` |
| App icon | the files in `icons/` (keep the names and sizes) |

## How products stay current

`catalog.json` is a copy of the active products last refreshed on 23 December 2026, so the app opens fast and works offline. When a shopper opens a collection or a product, the app also asks Shopify's public Storefront API for the newest pieces, prices and stock. Products removed from the store stay listed in the app until `catalog.json` is refreshed.

`SYNC.md` explains how the app is kept in step with the shop.

There are no passwords or keys in these files. Never add a Shopify Admin API token to this repository.
