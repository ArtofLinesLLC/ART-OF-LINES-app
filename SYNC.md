# Keeping the app in step with the shop

The app follows the website, never the other way round. A sync changes only this repository. `sync.json` holds how far the last sync got.

## 1. Products
Run these read-only Admin GraphQL queries and save each result to a file.

All active products, every page, 100 at a time:
`products(first:$first, after:$after, query:"status:active", sortKey:ID){pageInfo{hasNextPage endCursor} nodes{handle title priceRangeV2{minVariantPrice{amount}}}}`

Products changed since `productsThrough`, every page, 50 at a time:
`products(first:$first, after:$after, query:"status:active updated_at:>='TIME'"){pageInfo{hasNextPage endCursor} nodes{handle title productType createdAt onlineStoreUrl description(truncateAt:400) media(first:4){nodes{preview{image{url}}}} options{name} collections(first:25){nodes{handle}} variants(first:60){nodes{legacyResourceId title price compareAtPrice availableForSale}}}}`

Then: `python3 tools/sync.py --all <files> --changed <files>`. It prints what changed and stops without writing if pages are missing.
If a product was renamed (same item, new handle: removed and added share variant ids), add `'old': 'new'` to `renamed` in `config.js`.
If it lists products as still different, fetch those by handle and run it again.

## 2. Collections
Compare the handles in `config.js` (`artworks`, `menu`) with the shop's collections. If a collection's address changed (same collection, new handle), change it in `config.js` and add `old: 'new'` to `moved`. Use the shop's title as the artwork name.
`menu` and `artistLinks` follow the website menu (`main-menu-stage`) too: same names, order and sub-categories.
`artworks` follows the "Shop by Artwork" list in the website menu (`main-menu-stage`), in the same order. `order` holds the first 12 handles of New Arrivals and Best Sellers in Shopify's own order.

## 3. Home screen
Read the live theme (role MAIN). If its id and `updatedAt` match `sync.json`, skip this step. Otherwise read `templates/index.json`, `sections/header-group.json`, `sections/footer-group.json` and `config/settings_data.json` and compare with `config.js`:
the order of the sections, logo, announcement text and code, the moving band (`marquee`), the full "Art Without Boundaries", "Meet the Artist", "Watch the line" and "Join the Line" wording, `homeArt`, free-shipping amount, main photo and button, video section, "Worn Loud" photos and note, "Meet the artist" photo, artwork order, footer logo and text (`footer`), and the accent color (`--acid` in `style.css`).
Get photo and video addresses from Shopify Files. Keep the note that says model photos are AI-styled whenever those photos are shown. Nailah wants the app to look exactly like the website, so use the website's full wording and section order. App-only parts (install steps, tabs, hearts) stay. Never copy customer reviews or names into this repository; the app links to the reviews instead.

Product page: read `templates/product.json` too. Copy the "See it worn" photos into `worn` and videos into `wornVideo`, and check the delivery and refund notes in `app.js`.

## 4. Check and publish
Raise the number in `NAME` in `sw.js`, and the three matching `?v=` numbers in `index.html`. Run `node --check app.js` and `node --check config.js`. Every `#p-` product and `#c-` collection used in `config.js` must exist in `catalog.json`. Update `sync.json`, commit, push to `main`, wait for the Pages build to finish, then open the live app and look at the home screen and one product.
If nothing changed, change nothing and do not commit.
