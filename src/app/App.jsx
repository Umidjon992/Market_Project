import { Suspense, useEffect, useMemo } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import { Footer, Header } from "@/components/layout";
import { PageLoader, ScrollTopButton } from "@/components/ui";
import RouteEffects from "./RouteEffects";
import { preloadPages, routes } from "./routes";
import { createAppTheme } from "./theme";

const PRELOAD_DELAY_MS = 1500;

// The frame of the site: header, the current page, footer
const App = () => {
  const { pathname } = useLocation();
  const { lang, theme } = useSelector((state) => state.settings);
  const muiTheme = useMemo(() => createAppTheme(theme), [theme]);

  useEffect(() => {
    const timer = setTimeout(preloadPages, PRELOAD_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  // The colours in styles/index.css follow data-theme; screen readers and
  // the browser follow lang
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
  }, [theme, lang]);

  return (
    <ThemeProvider theme={muiTheme}>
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
    </ThemeProvider>
  );
};

export default App;
