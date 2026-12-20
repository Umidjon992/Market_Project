import { useEffect, useLayoutEffect, useRef } from "react";
import { matchPath, useLocation, useNavigationType } from "react-router-dom";
import { KEYS, session } from "@/lib/storage";
import { setDescription } from "@/lib/meta";
import { useT } from "@/i18n";
import { routes } from "./routes";

const SITE_NAME = "FastExpress";

// "Cart — FastExpress"; undefined when the page sets its own title
const getTitle = (pathname, t) => {
  const route = routes.find(
    ({ path }) => path !== "*" && matchPath({ path, end: true }, pathname),
  );
  if (!route) return `${t("title.notFound")} — ${SITE_NAME}`;
  if (route.path === "/") return SITE_NAME;
  return route.title && `${t(route.title)} — ${SITE_NAME}`;
};

// The first page of a visit always gets the history key "default". When the
// page was opened anew (not reloaded, not reached with Back), forget what an
// earlier visit in this tab saved under that key.
const forgetPreviousVisit = () => {
  const [entry] = performance.getEntriesByType("navigation");
  if (!entry || entry.type === "navigate") {
    session.remove(KEYS.scroll("default"));
    session.remove(KEYS.catalogVisible("default"));
  }
};
forgetPreviousVisit();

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

  const t = useT();

  // A product page replaces both with the name and text of its product
  useEffect(() => {
    const title = getTitle(pathname, t);
    if (title) document.title = title;
    setDescription(t("meta.description"));
  }, [pathname, t]);

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    const firstRender = previousPath.current === null;
    previousPath.current = pathname;

    let timer;

    if (navigationType === "POP") {
      const target = session.get(KEYS.scroll(key), 0);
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

    // Remember the position of this history entry while the user scrolls
    let frame = 0;
    const onScroll = () => {
      if (restoring.current || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!restoring.current) {
          session.set(KEYS.scroll(key), Math.round(window.scrollY));
        }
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
