import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { RouteEffects, ToTop } from "./ui";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/footer";
import Home from "./components/Home/Home";

// Pages other than Home are loaded only when the user opens them
const ProductList = lazy(() => import("./components/Product/ProductList"));
const ProductPage = lazy(() => import("./components/Product/ProductPage"));
const Cart = lazy(() => import("./components/Cart/Cart"));
const Checkout = lazy(() => import("./components/Checkout/Checkout"));
const About = lazy(() => import("./components/About/About"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const Login = lazy(() => import("./components/Auth/Login"));
const Register = lazy(() => import("./components/Auth/Register"));
const Profile = lazy(() => import("./components/Profile/Profile"));
const Favorites = lazy(() => import("./components/Favorites/Favorites"));
const Error = lazy(() => import("./components/Error/Error"));

const PageLoader = () => (
  <div
    style={{
      minHeight: "78.7vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress />
  </div>
);

const App = () => {
  return (
    <div>
      <RouteEffects />
      <Header />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </Suspense>
      <ToTop />
      <Footer />
    </div>
  );
};

export default App;
