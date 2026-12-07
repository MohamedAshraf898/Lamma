# LAMMA | لَمّة — Shopify theme

Online Store 2.0 theme built from the LAMMA brand brief. Arabic RTL is the default and English (LTR) also works. Brand colors are brown #7A4B2E, sand #E3CFAF, white and gold #D4AF37. Arabic text uses Zain and Latin text uses Montserrat.

## Run / upload
```bash
shopify theme dev --store <your-store>.myshopify.com   # live preview
shopify theme push --unpublished                       # upload as a draft theme
shopify theme check                                    # lint (0 errors)
```

## Store setup
- **Language:** set Arabic as the default language (Settings → Languages). This switches the site to `dir="rtl"`.
- **Menus:** `main-menu` is used in the header and footer; `footer` holds the help links.
- **Theme settings → Conversion:** free-shipping threshold, trust points, low-stock threshold, delivery days, the cart upsell collection and the gift note.
- **Theme settings → WhatsApp:** your number turns on the floating button, the product-page link and the FAQ link.
- **Homepage:** in the customizer, assign the Ramadan collection to *Featured collection* and to each *Collection tiles* block.
- **Optional product metafields:**
  - `custom.subtitle`: short line under the title
  - `custom.materials`, `custom.assembly`: product-page tabs
  - `reviews.rating` / `reviews.rating_count`: stars, filled in by most review apps
- **Card badges:** tag a product `badge:الأكثر مبيعاً` to show a custom badge on its card.

## Confirm before launch (placeholders written from assumptions)
- Testimonials and the 4.9 score are **sample content**. Replace them with real reviews or remove the section.
- Free shipping over 1500 EGP, 14-day returns, a 10% newsletter discount, free gift wrapping, 2–5 day delivery.
- Moisture-resistance wording should match the real test limits (as the brief notes).
- The metal used for inlays is not named on purpose (the brief says copper vs. aluminium still needs to be confirmed).
- The Ramadan countdown date is set in the hero section.
