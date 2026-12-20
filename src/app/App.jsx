import { Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header } from "@/components/layout";
import { PageLoader, ScrollTopButton } from "@/components/ui";
import RouteEffects from "./RouteEffects";
import { preloadPages, routes } from "./routes";

const PRELOAD_DELAY_MS = 1500;

// The frame of the site: header, the current page, footer
const App = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(preloadPages, PRELOAD_DELAY_MS);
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
            {routes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.Component />}
              />
            ))}
          </Routes>
        </main>
      </Suspense>
      <ScrollTopButton />
      <Footer />
    </div>
  );
};

export default App;
