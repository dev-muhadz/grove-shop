# Make Grove Your Own — Storefront Template

Welcome to your new storefront.

Grove is a ready-to-customise e-commerce front end for a home, kitchen, lifestyle or independent retail brand. The pages, product cards, shopping interactions and visual themes are already in place. Your job is to bring your own brand, products, policies and services into the experience.

You do not need React, Vue, Tailwind or a build process to get started. Grove is built with HTML, CSS and modern JavaScript, so you can open the files, understand how they fit together and start making changes straight away.

> **A quick note before you launch:** Grove is a front-end template, not a complete online-store system. The cart and wishlist work in the visitor's browser, while checkout and newsletter signup are demonstrations. No real orders, payments, email subscriptions or customer accounts are created. The sections below show you what is ready and what needs connecting before you accept customers.

---

## 1. Get your storefront running

First, download or clone this project and open its folder in your code editor.

Because Grove uses JavaScript modules, opening `index.html` directly with a `file://` address may stop some features from loading. Run it through a small local web server instead.

Choose whichever option is easiest for you:

**Option A — VS Code Live Server**

1. Open the Grove folder in VS Code.
2. If you have the Live Server extension, right-click `index.html`.
3. Choose **Open with Live Server**.
4. Your browser will open the local storefront.

**Option B — Python**

Open a terminal in the Grove folder and run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

**Option C — Node.js**

If Node.js is installed, run:

```bash
npx serve .
```

Open the local address printed in your terminal.

That's it. You should now be able to move between the home page, shop, product page, cart, wishlist and demo checkout.

---

## 2. Take a quick tour

Here is where everything lives, so you can find the right file without hunting around:

```text
grove/
├── index.html          Home page
├── shop.html           Product catalogue, filters and search
├── product.html        Product details and image gallery
├── cart.html           Full cart page
├── checkout.html       Visual, demonstration checkout
├── wishlist.html       Saved products
├── css/
│   ├── variables.css   Colours, fonts, spacing and theme settings
│   ├── style.css       Main layout, typography, header and footer
│   └── components.css  Product cards, buttons, drawers, forms and UI pieces
├── js/
│   ├── mockData.js     Demo products and categories
│   ├── cart.js         Cart, wishlist and order-total calculations
│   ├── storeConfig.js  Currency, tax, shipping and demo promo settings
│   ├── main.js         Shared navigation, themes, product cards and home page
│   ├── filter.js       Shop search, filters and sorting
│   ├── product.js     Product detail page behaviour
│   └── checkout.js    Demonstration checkout steps
└── images/
    └── products/      Local WebP product photographs
```

You can customise the storefront without changing every file. Most of the important content has a clear home.

---

## 3. Give the store your brand

Start with the visible name, logo mark, colours and page titles. The current store name is **Grove**, and it appears in more than one place.

To rebrand it:

1. Search the HTML files for the word `Grove` and replace the visible brand text with your store name.
2. Update the page titles, descriptions, canonical URLs and social-sharing metadata in each HTML file.
3. Replace the small diamond brand mark with your own logo or mark.
4. Update the footer copyright text and any brand-specific wording.

The main pages are `index.html`, `shop.html`, `product.html`, `cart.html`, `checkout.html` and `wishlist.html`.

**A useful tip:** Search across the whole project for `Grove` in your editor. That makes it much easier to catch brand references in page titles and metadata as well as the text visitors can see.

### Choose your store's look

Open `css/variables.css`. This is the main place to change the colours, typography and spacing used throughout the storefront.

Three themes are already included:

- `light` — the clean, warm default look.
- `dark` — a darker alternative.
- `neo` — a brighter, more expressive palette.

The theme buttons in the header are already connected and remember a visitor's choice in that browser. To make one theme your default, change the `data-theme` value on the `<html>` element in the HTML pages. To create another theme, use one of the existing theme blocks in `variables.css` as your starting point and add a matching theme button.

---

## 4. Add your own products

Your demo catalogue is stored in **`js/mockData.js`**. This is the first file to open when you want to replace the sample products with your own.

Each product has information such as:

- A unique product ID and product name.
- Its category and selling price.
- An optional comparison price.
- Product images.
- Available colours and sizes.
- Stock information.
- A description, rating and specifications.

The product entries are grouped in the `PRODUCTS` array. Edit the existing examples or add new entries using the same field structure. Keep each product ID unique, and make sure its category matches one of the categories listed near the top of the file.

### Add or replace a product photo

1. Put your own appropriately licensed product image inside `images/products/`.
2. Give the image a clear filename, such as `linen-table-runner.webp`.
3. Open `js/mockData.js` and find the product you want to update.
4. Replace its image path in the `images` array with your new file path.

For example:

```js
images: ["images/products/linen-table-runner.webp"],
```

Some products have a second image for the hover effect on product cards. If you have a useful alternate view, add its path as the second item in that product's `images` array. If you only have one suitable photo, one image is perfectly fine.

The included photographs are stored locally, so the storefront does not need an external image service to display them. Their source links and contributor credits are in `images/IMAGE_SOURCES.md`. Before publishing your customised store, use photos you own or have permission to use, and check the licence for every image you add.

**Please replace the sample product information before launch.** The names, prices, ratings, review counts, stock quantities, product descriptions, materials and origin details are example content. They are not verified claims about your products.

---

## 5. Set your prices, currency and delivery rules

The sample catalogue uses US-dollar prices. Your main store settings now live together in **`js/storeConfig.js`**. This is the first file to open when you want to change the currency, tax, delivery charges or demo discount codes.

Here are the main settings to review:

| Setting | Where to find it | What it controls |
|---|---|---|
| Currency | `currency` and `locale` in `js/storeConfig.js` | Currency symbol, format and number display |
| Tax rate | `taxRate` in `js/storeConfig.js` | Demo tax calculation |
| Free-shipping amount | `freeShippingThreshold` in `js/storeConfig.js` | Order amount that qualifies for free shipping |
| Standard shipping fee | `flatShippingRate` in `js/storeConfig.js` | Delivery fee below the free-shipping amount |
| Discount codes | `promoCodes` in `js/storeConfig.js` | Demo promo codes and their discounts |

The current example uses a 7.5% tax rate, free shipping from $100 and an $8 standard shipping fee. These are sample settings, not tax or delivery advice. Replace them with rules that are accurate for your business and the places where you sell. You can edit all of these values in one place, without searching through the cart calculations.

For currency, use a valid three-letter currency code such as `USD`, `NGN` or `GBP`. Set the matching number-format locale too (for example, `en-US` or `en-NG`). The currency code controls the currency display; it does not convert your product prices. Enter your prices in the currency you choose.

The product prices in `js/mockData.js` are numeric values. When you change the currency in `storeConfig.js`, product cards, homepage feature prices, the product page, cart, checkout and shop price filter all use the same currency formatter. The homepage feature labels also pull their product names and prices from the matching product IDs, so they stay in step when you edit the catalogue. Keep your prices, shipping rules and tax settings in the same currency.

The demo promo codes are `GROVE10`, `WELCOME15` and `FREESHIP`. Change or remove them in `js/storeConfig.js` before presenting the store as your own.

The product page also contains example shipping and returns wording in `product.html`. Update that paragraph to match your actual dispatch times, delivery charges, free-shipping conditions and returns policy. The cart's delivery calculation and the policy shown to customers should always agree.

---

## 6. Update the links customers will use

The home page and shop page include clearly marked, non-clickable footer placeholders for:

- Shipping and returns.
- Order tracking.
- Customer contact.
- Instagram.
- Pinterest.

These are **placeholders**, not working customer-service or social destinations. They are displayed as plain text so visitors do not accidentally click a link that goes nowhere. In `index.html` and `shop.html`, replace each placeholder `<span>` with an `<a>` that points to the correct page or profile for your business. For example, connect Shipping & Returns to your real policy page and Contact Us to a support page or email address you actually manage.

Order tracking also needs a real order-management or fulfilment service. Do not leave the placeholder links in place when you launch.

---

## 7. Understand what is connected — and what is still a demo

Grove gives you a working front-end experience to customise. It does not quietly create accounts or send information to services behind the scenes.

**Cart and wishlist**

Visitors can add products, change quantities and save favourites. These choices are stored in that browser using `localStorage`. They are not synced between devices and are not stored in a central customer account. Connect a backend if you need persistent customer carts, accounts or order records.

**Newsletter form**

The newsletter form currently demonstrates the interaction only. It displays a demo message; it does not add the visitor to an email list or send their address to a mailing provider. Connect a service such as your chosen email-marketing platform before collecting subscriptions.

**Checkout and payment**

The checkout is a visual demonstration of a multi-step flow. It does not submit orders, charge cards, contact PayPal or Apple Pay, or send confirmation emails. The order confirmation is simulated.

> **Important: Do not enter real card numbers, security codes, passwords or other sensitive payment details into this demo checkout.** It is not connected to a secure payment processor. Before accepting payments, replace the demonstration flow with a properly integrated payment provider and a secure server-side order process. Never handle or store raw card details in this front-end template.

**Product data and inventory**

The catalogue is static sample data in `js/mockData.js`. Stock values and product details do not update from a warehouse or inventory system. Connect your own backend or commerce platform if you need live stock, real orders or product management.

**External fonts**

The template loads its selected fonts from Google Fonts. An internet connection is needed to fetch those fonts. If you prefer to avoid that external request, change the font setup in the HTML files and use the local fallback fonts already defined in the CSS.

---

## 8. A note about connecting a real product API

The current `mockData.js` module exports product and category data synchronously. It is designed to make the demo storefront easy to run without a backend.

A real API usually responds asynchronously. Connecting one is not simply a matter of replacing this file with a `fetch()` call: the modules that currently read the exported product arrays and helper functions will also need to be updated to wait for and handle the API response. Keep the existing data shape as a guide when you plan that integration.

---

## 9. Before you put your store online

Take a few minutes to work through this launch checklist:

- [ ] Replace the Grove name, logo mark and brand references.
- [ ] Add your real products, prices, descriptions, specifications and stock information.
- [ ] Replace sample product photos with images you have permission to use.
- [ ] Set your currency, tax, shipping and promotional rules in `js/storeConfig.js`.
- [ ] Update the shipping and returns wording in `product.html` to match those rules.
- [ ] Replace every footer placeholder with a real destination.
- [ ] Connect the newsletter form to your email provider, or remove it.
- [ ] Connect a real commerce backend and payment provider before accepting orders.
- [ ] Add your real shipping, returns, privacy and customer-support information.
- [ ] Test the pages on mobile and desktop after your changes.

---

## 10. A few final details

- **No build step is required.** This is a static HTML, CSS and JavaScript project.
- **No JavaScript framework is required.** The template uses native ES modules.
- **Cart and wishlist data are browser-specific.** Clearing browser storage removes that local demo data.
- **Image credits are available.** See `images/IMAGE_SOURCES.md` for the included photo sources.
- **Accessibility has been considered.** The template includes semantic page structure, a skip link, visible keyboard focus, accessible labels for interactive controls and reduced-motion support. Always re-test accessibility after making changes.

Have fun making it yours. The storefront is your starting point — your brand, products, policies and connected services are what turn it into your store.
