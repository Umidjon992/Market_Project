# 🛒 FastExpress — Market Project

![Banner](https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3)

### 🔗 [Live Demo](https://market-project-eta.vercel.app/)

## 🌟 Overview

**FastExpress** is a demo online store built with React and Vite. It is a front-end learning project: products come from the public [DummyJSON](https://dummyjson.com) API and there is no backend of its own.

---

## ✨ Features

* **🏠 Home page:** popular categories, the top rated products and the products you viewed recently.
* **🛍️ Catalogue:** all products from the API, shown 20 at a time with a "Show more" button.
* **🔎 Search and filters:** search by name or brand, filter by category, price, rating, brand and stock, sort by price, rating or discount; everything is kept in the page address.
* **🏷️ Product cards:** discount badge with the old price, and an "Add to cart" button right on the card.
* **📄 Product page:** image gallery, rating, stock, delivery info, reviews and similar products; choose a quantity and "Add to Cart".
* **🛒 Cart and checkout:** quantities are limited by the stock, emptying the cart asks first, the cart survives a reload and follows other open tabs; checkout needs a login and ends with an order confirmation.
* **👤 Login and Register:** forms with validation. New accounts are saved in the browser (only a hash of the password), so they can log in again; the DummyJSON demo accounts work too.
* **❤️ Favorites:** save products with the heart button and find them on the Favorites page.
* **🧾 Profile:** account details and the history of orders placed in this browser.
* **🌙 Dark theme and 🌐 two languages:** switches in the header; English and Russian interface (product names and descriptions come from the API in English).
* **📱 Responsive header:** burger menu on small screens, closes with Esc.

### Demo limitations

* Registration is saved in the browser only: an account made here does not exist on another device.
* Checkout shows a confirmation screen, but no order is sent anywhere.
* The contact form does not send messages.
* Link previews (Open Graph) are the same for every page: without a server the product pages cannot have their own.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19 + Vite** | UI and build tool |
| **React Router** | Pages and navigation |
| **Redux Toolkit** | Cart, user, favorites, orders and settings |
| **MUI** | UI components |
| **Motion** | Header animation |
| **Vitest + Testing Library** | Unit and interface tests |
| **Vercel** | Deployment |

---

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Umidjon992/Market_Project.git
    ```
2.  **Navigate into the directory:**
    ```bash
    cd Market_Project
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To log in, use the DummyJSON demo account shown on the Login page.

Run the tests (store, filters, forms, translations and a full "catalogue → cart → order" scenario):

```bash
npm test
```

---

## 📁 Project Structure

Each folder has one job. Imports from another folder start with `@/`,
which means `src/` (for example `@/store/actions`).

```
src/
  main.jsx        entry point: router, store and theme around the app
  app/            the frame of the site
    App.jsx         header + current page + footer
    routes.js       every page address, its title and lazy loading
    RouteEffects.jsx  tab titles and scroll position on navigation
    theme.js        MUI theme (font)
  pages/          one folder per page, with its own styles and helpers
    Home/  Catalog/  Product/  Cart/  Checkout/  Favorites/
    Profile/  Auth/ (Login, Register)  About/  Contact/  NotFound/
  components/     pieces used by several pages
    layout/         Header, Footer
    products/       ProductCard, ProductGrid, FavoriteButton, RecentlyViewed
    ui/             PageContainer, PageHero, PageLoader, ScrollTopButton
  store/          Redux: actions.js, reducers/ (auth, cart, favorites, orders,
                  recent, settings)
                  and saving to the browser + syncing between tabs in index.js
  api/            all requests to DummyJSON (client, products, auth);
                  localUsers.js: accounts registered in this browser
  i18n/           en.js and ru.js: every text of the interface; useT()
  hooks/          useProducts: the catalogue, loaded once for all pages
                  useForm: values, errors and field props of a form
  lib/            storage.js: safe localStorage / sessionStorage helpers;
                  cart.js: cart count, total and price formatting;
                  product.js: discount, stock limit, card fields
  styles/         index.css: the colours of the light and dark themes
```

Where to look:

| I want to change…                    | Open                          |
| ------------------------------------ | ----------------------------- |
| a page                               | `src/pages/<Page>/`           |
| add a page or change an address      | `src/app/routes.js`           |
| the header or footer                 | `src/components/layout/`      |
| how a product card looks             | `src/components/products/`    |
| cart, favorites or orders logic      | `src/store/reducers/`         |
| the rules of a form                  | `orderForm.js`, `messageForm.js`, `accountForm.js` next to the page |
| where data comes from                | `src/api/`                    |
| a text or its translation            | `src/i18n/en.js`, `src/i18n/ru.js` |
| a colour (light or dark theme)       | `src/styles/index.css`        |

---

### 📩 Contact

[@bandainlol](https://t.me/bandainlol) - umidjontorayev59@gmail.com

Project Link: [https://market-project-eta.vercel.app/](https://market-project-eta.vercel.app/)
