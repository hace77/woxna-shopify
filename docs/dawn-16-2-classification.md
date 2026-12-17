# Dawn 16.2 classification

Branch: `dawn-16-2`
Compared Dawn tags `v16.0.0` → `v16.2.0` against current Woxna theme.

| Bucket | Core count | Meaning |
| --- | ---: | --- |
| `TAKE_DAWN` | 34 | Identical to Dawn 16.0 → copy Dawn 16.2 as-is |
| `MANUAL_MERGE` | 22 | Changed by us and by Dawn → merge by hand |
| `ADD_FROM_DAWN` | 3 | New in Dawn 16.2 → add |
| `NO_ACTION` | 0 | Already matches Dawn 16.2 → skip |
| `REMOVED_IN_DAWN` | 0 | Gone in Dawn 16.2 → review |
| `MISSING_IN_WOXNA_MODIFIED` | 0 | Dawn changed; missing locally → consider add |

Locales in Dawn delta: 92 files (take=0, manual=51, same=0, add=41).
Active shop locales to prioritize: `en.default`, `sv`, `nl`, `de`.

## TAKE_DAWN (34)

- `assets/component-cart-items.css` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/component-cart-notification.css` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/component-disclosures.css` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/global.js` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/pickup-availability.js` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/quick-add-bulk.js` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/quick-order-list.js` (M) — identical to Dawn 16.0 → safe to take 16.2
- `assets/standard-actions-override.js` (M) — identical to Dawn 16.0 → safe to take 16.2
- `sections/pickup-availability.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/article-card.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/card-collection.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/cart-disclosure-indicator.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/cart-notification.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/country-localization.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/facets.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/gift-card-recipient-form.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/header-search.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/icon-accordion.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/language-localization.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/loading-spinner.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/meta-tags.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/pagination.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/price-facet.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/product-disclosures.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/progress-bar.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/quantity-input.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/quick-order-list-row.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/quick-order-list.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/quick-order-product-row.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/share-button.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/social-icons.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/swatch-input.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/swatch.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2
- `snippets/unit-price.liquid` (M) — identical to Dawn 16.0 → safe to take 16.2

## MANUAL_MERGE (22)

- `assets/cart.js` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `config/settings_schema.json` (M) — Woxna differs from Dawn 16.0 and 16.2
- `sections/cart-notification-product.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `sections/featured-product.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `sections/main-cart-items.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `sections/main-collection-product-grid.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `sections/main-product.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `sections/main-search.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/buy-buttons.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `snippets/card-product.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/cart-drawer.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2 ⚠️ protected
- `snippets/header-drawer.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/header-dropdown-menu.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/header-mega-menu.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/icon-with-text.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/price.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-media-gallery.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-media-modal.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-media.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-thumbnail.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-variant-options.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2
- `snippets/product-variant-picker.liquid` (M) — Woxna differs from Dawn 16.0 and 16.2

## ADD_FROM_DAWN (3)

- `assets/icon-disclosure-info.svg` (A) — new in Dawn 16.2
- `sections/store-availability.liquid` (A) — new in Dawn 16.2
- `snippets/store-availability-content.liquid` (A) — new in Dawn 16.2

## NO_ACTION (0)

_None._

## REMOVED_IN_DAWN (0)

_None._

## MISSING_IN_WOXNA_MODIFIED (0)

_None._

## Protected / high-care files in this upgrade

These touch gift box, cart sync, or related Woxna logic:

- `assets/cart.js` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2
- `sections/cart-notification-product.liquid` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2
- `sections/main-cart-items.liquid` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2
- `sections/main-product.liquid` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2
- `snippets/buy-buttons.liquid` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2
- `snippets/cart-drawer.liquid` → **MANUAL_MERGE** — Woxna differs from Dawn 16.0 and 16.2

## Active locales detail

- `locales/de.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/de.schema.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/en.default.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/en.default.schema.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/nl.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/nl.schema.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/sv.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2
- `locales/sv.schema.json` → `MANUAL_MERGE` — Woxna differs from Dawn 16.0 and 16.2

## Suggested merge order

1. Copy all `TAKE_DAWN` core files from Dawn `v16.2.0`.
2. Add `ADD_FROM_DAWN` files (store-availability).
3. Cart/Standard Actions: `assets/global.js` + `assets/standard-actions-override.js` are TAKE_DAWN (copy as-is). Manual-merge only `assets/cart.js` (keep gift-box prune/sync while taking Dawn 16.1.1 cart refresh).
4. Manual-merge product/cart UI: `snippets/buy-buttons.liquid`, `snippets/cart-drawer.liquid`, `sections/main-cart-items.liquid`, `sections/main-product.liquid` (pickup already TAKE/ADD).
5. Remaining `MANUAL_MERGE` snippets (cards, media, header menus, etc.).
6. Active locales only (`en`/`sv`/`nl`/`de`); leave other locale adds for later unless needed.
7. Bump `config/settings_schema.json` `theme_version` to `16.2.0` as part of its merge.
8. Do **not** copy Dawn `settings_data.json` merchant config.

## Next step

Apply TAKE_DAWN + ADD_FROM_DAWN, then manual-merge protected cart/product files on `dawn-16-2`.
