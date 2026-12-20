import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const SITE = "FastExpress";

const TITLES = {
  "/": SITE,
  "/product": `Products — ${SITE}`,
  "/favorites": `Favorites — ${SITE}`,
  "/cart": `Cart — ${SITE}`,
  "/checkout": `Checkout — ${SITE}`,
  "/about": `About — ${SITE}`,
  "/contact": `Contact — ${SITE}`,
  "/login": `Login — ${SITE}`,
  "/register": `Register — ${SITE}`,
  "/profile": `Profile — ${SITE}`,
};

// Runs on every page change: sets the tab title and scrolls to the top.
const RouteEffects = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // A product page sets its own title once the product is loaded
    if (!pathname.startsWith("/product/")) {
      document.title = TITLES[pathname] || `Page not found — ${SITE}`;
    }

    // Keep the browser's own position for Back/Forward
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
};

export default RouteEffects;
