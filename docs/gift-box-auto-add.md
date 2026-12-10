# Gift box auto-add

When a customer adds a saw or combo to the cart, the theme can automatically add a matching gift box product so inventory is tracked.

## Admin setup

1. Create gift box products (Unlisted, inventory tracked, tag `gift-box`, price as needed).
2. Metafield definitions (both product reference):
   - Product: `custom.gift_box`
   - Variant: `custom.gift_box`
3. Mapping rules:
   - **Combos/bundles:** set `gift_box` on the **product** only. Leave variant empty.
   - **Regular saws:** set `gift_box` on each **variant** only. Leave product empty.
   - Never fill both on the same item.

## Runtime rules

- Resolution: product `gift_box` first → else variant `gift_box` → never both.
- Same quantity as the trigger product.
- Gift box is added **before** the main product so the main product stays on top in cart/checkout.
- Gift box sold out → main product still adds; gift box is skipped.
- If main product add fails after gift box was added, the gift box line is removed.
- Products tagged `gift-box` never trigger another gift box.
- Shown in cart as a compact locked line (label “Ingår”, no qty +/- or remove).
- Cart count badge excludes gift boxes so customers only see visible product qty.
- Gift box lines are linked via `_gift_box_for` (parent variant id) and sync/remove when the parent line quantity changes or is removed.
- Still visible on orders and packing slips.

## Theme files

- `snippets/buy-buttons.liquid` — gift box JSON map on `<product-form>`
- `assets/product-form.js` — auto-add after successful add-to-cart

## Test checklist

- [ ] Saw variant → correct gift box
- [ ] Switch variant → other gift box
- [ ] Combo product → combo gift box only
- [ ] Saw + combo (two adds) → two gift boxes
- [ ] Gift box sold out → saw still adds
- [ ] Qty 2 → two gift boxes
- [ ] Sticky ATC → same behavior
