# 🛒 FastExpress — Market Project

![Banner](https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3)

### 🔗 [Live Demo](https://market-project-eta.vercel.app/)

## 🌟 Overview

**FastExpress** is a demo online store built with React and Vite. It is a front-end learning project: products come from the public [DummyJSON](https://dummyjson.com) API and there is no backend of its own.

---

## ✨ Features

* **🏠 Home page:** popular categories and the top rated products.
* **🛍️ Catalogue:** all products from the API, shown 20 at a time with a "Show more" button.
* **🔎 Search, categories and sorting:** filter products by title and category, sort by price or rating; the filters are kept in the page address.
* **📄 Product page:** image gallery, rating, stock, delivery info, reviews and similar products; choose a quantity and "Add to Cart".
* **🛒 Cart and checkout:** change quantities, keep the cart after a page reload, fill in delivery details and get an order confirmation.
* **👤 Login and Register:** forms with validation, using the DummyJSON demo auth.
* **❤️ Favorites:** save products with the heart button and find them on the Favorites page.
* **🧾 Profile:** account details and the history of orders placed in this browser.
* **📱 Responsive header:** burger menu on small screens.

### Demo limitations

* Registration is not saved on a server, so a registered user cannot log in again later.
* Checkout shows a confirmation screen, but no order is sent anywhere.
* The contact form does not send messages.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19 + Vite** | UI and build tool |
| **React Router** | Pages and navigation |
| **Redux Toolkit** | Cart and user state |
| **MUI** | UI components |
| **Motion** | Header animation |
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

Run the tests (cart, favorites, orders and form validation logic):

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
    products/       ProductCard, ProductGrid, FavoriteButton
    ui/             PageContainer, PageHero, PageLoader, ScrollTopButton
  store/          Redux: actions.js, reducers/ (auth, cart, favorites, orders)
                  and saving to the browser in index.js
  api/            all requests to DummyJSON (client, products, auth)
  hooks/          useProducts: the catalogue, loaded once for all pages
                  useForm: values, errors and field props of a form
  lib/            storage.js: safe localStorage / sessionStorage helpers;
                  cart.js: cart count, total and price formatting
  styles/         global styles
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

---

### 📩 Contact

[@bandainlol](https://t.me/bandainlol) - umidjontorayev59@gmail.com

Project Link: [https://market-project-eta.vercel.app/](https://market-project-eta.vercel.app/)
