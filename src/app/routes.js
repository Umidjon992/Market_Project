import { lazy } from "react";
import Home from "@/pages/Home/Home";

// Every page except Home is downloaded only when it is opened
const pages = {
  Catalog: () => import("@/pages/Catalog/Catalog"),
  ProductPage: () => import("@/pages/Product/ProductPage"),
  Cart: () => import("@/pages/Cart/Cart"),
  Checkout: () => import("@/pages/Checkout/Checkout"),
  Favorites: () => import("@/pages/Favorites/Favorites"),
  Profile: () => import("@/pages/Profile/Profile"),
  Login: () => import("@/pages/Auth/Login"),
  Register: () => import("@/pages/Auth/Register"),
  About: () => import("@/pages/About/About"),
  Contact: () => import("@/pages/Contact/Contact"),
  NotFound: () => import("@/pages/NotFound/NotFound"),
};

const Catalog = lazy(pages.Catalog);
const ProductPage = lazy(pages.ProductPage);
const Cart = lazy(pages.Cart);
const Checkout = lazy(pages.Checkout);
const Favorites = lazy(pages.Favorites);
const Profile = lazy(pages.Profile);
const Login = lazy(pages.Login);
const Register = lazy(pages.Register);
const About = lazy(pages.About);
const Contact = lazy(pages.Contact);
const NotFound = lazy(pages.NotFound);

// The address of every page, and the title shown on its browser tab
// (a key of the dictionaries in src/i18n).
// Home shows just the site name; a product page sets its own title from
// the product name.
export const routes = [
  { path: "/", Component: Home },
  { path: "/product", Component: Catalog, title: "title.products" },
  { path: "/product/:id", Component: ProductPage },
  { path: "/cart", Component: Cart, title: "title.cart" },
  { path: "/checkout", Component: Checkout, title: "title.checkout" },
  { path: "/favorites", Component: Favorites, title: "title.favorites" },
  { path: "/profile", Component: Profile, title: "title.profile" },
  { path: "/login", Component: Login, title: "title.login" },
  { path: "/register", Component: Register, title: "title.register" },
  { path: "/about", Component: About, title: "title.about" },
  { path: "/contact", Component: Contact, title: "title.contact" },
  { path: "*", Component: NotFound, title: "title.notFound" },
];

// Download the most visited pages in the background after the first paint,
// so opening one later does not wait for its code
export const preloadPages = () => {
  [
    pages.Catalog,
    pages.ProductPage,
    pages.Cart,
    pages.Favorites,
    pages.Login,
    pages.Register,
    pages.About,
    pages.Contact,
  ].forEach((load) => load());
};
