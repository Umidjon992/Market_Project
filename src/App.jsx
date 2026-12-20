import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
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

// Loaded in the background after the first paint, so opening a page later
// does not wait for its code
const preloadPages = () => {
  import("./components/Product/ProductList");
  import("./components/Product/ProductPage");
  import("./components/Cart/Cart");
  import("./components/Favorites/Favorites");
  import("./components/Auth/Login");
  import("./components/Auth/Register");
  import("./components/About/About");
  import("./components/Contact/Contact");
};

const PageLoader = () => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress />
  </div>
);

const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(preloadPages, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <RouteEffects />
      <Header />
      <Suspense fallback={<PageLoader />}>
        {/* The key restarts the fade-in on every page change */}
        <main className="page" key={pathname}>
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
        </main>
      </Suspense>
      <ToTop />
      <Footer />
    </div>
  );
};

export default App;
