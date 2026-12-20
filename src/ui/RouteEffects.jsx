import { useEffect, useLayoutEffect, useRef } from "react";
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

const scrollKey = (key) => `scroll:${key}`;

const readScroll = (key) => {
  try {
    return Number(sessionStorage.getItem(scrollKey(key))) || 0;
  } catch {
    return 0;
  }
};

const saveScroll = (key, value) => {
  try {
    sessionStorage.setItem(scrollKey(key), String(Math.round(value)));
  } catch {
    // storage may be unavailable; scroll restore is a nicety
  }
};

// The first page of a visit always gets the key "default". When the page was
// opened anew (not reloaded, not reached with Back), forget what an earlier
// visit in this tab saved under that key.
try {
  const [entry] = performance.getEntriesByType("navigation");
  if (!entry || entry.type === "navigate") {
    sessionStorage.removeItem(scrollKey("default"));
    sessionStorage.removeItem("catalogue-visible:default");
  }
} catch {
  // nothing to clean
}

// How long Back/Forward waits for a page to grow tall enough again
const RESTORE_STEP_MS = 50;
const RESTORE_MAX_STEPS = 40;

// Runs on every page change: sets the tab title and manages scrolling.
// A new page opens at the top; Back/Forward returns to where the user was.
const RouteEffects = () => {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(null);
  const restoring = useRef(false);

  useEffect(() => {
    // The browser restores too early, before the page content is back
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    // A product page sets its own title once the product is loaded
    if (!pathname.startsWith("/product/")) {
      document.title = TITLES[pathname] || `Page not found — ${SITE}`;
    }
  }, [pathname]);

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    const firstRender = previousPath.current === null;
    previousPath.current = pathname;

    let timer;

    if (navigationType === "POP") {
      const target = readScroll(key);
      let steps = 0;
      restoring.current = true;

      const restore = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max >= target || steps >= RESTORE_MAX_STEPS) {
          window.scrollTo(0, Math.min(target, Math.max(max, 0)));
          restoring.current = false;
          return;
        }
        steps += 1;
        timer = setTimeout(restore, RESTORE_STEP_MS);
      };
      restore();
    } else if (pathChanged && !firstRender) {
      // Changing a filter keeps the path, so the page stays where it is
      window.scrollTo(0, 0);
    }

    let frame = 0;
    const onScroll = () => {
      if (restoring.current || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!restoring.current) saveScroll(key, window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      restoring.current = false;
      window.removeEventListener("scroll", onScroll);
    };
  }, [key, pathname, navigationType]);

  return null;
};

export default RouteEffects;
