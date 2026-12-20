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

Run the tests (cart, favorites and orders logic):

```bash
npm test
```

---

## 📁 Project Structure

```
src/
  components/   pages and layout (Home, Product, Cart, Checkout, Favorites, Profile, Auth, About, Contact, Header, Footer)
  hooks/        shared hooks (product catalogue loader)
  redux/        actions, reducers (cart, auth, orders, favorites) and their tests
  store/        Redux store
  ui/           small shared UI (scroll-to-top button, page titles and scroll reset)
```

---

### 📩 Contact

[@bandainlol](https://t.me/bandainlol) - umidjontorayev59@gmail.com

Project Link: [https://market-project-eta.vercel.app/](https://market-project-eta.vercel.app/)
