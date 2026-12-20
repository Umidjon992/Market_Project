import { createTheme } from "@mui/material/styles";

// MUI components use the same typeface as the rest of the site (see --font
// in styles/index.css) and the same light or dark colours (see the
// variables there).
export const createAppTheme = (mode) =>
  createTheme({
    typography: {
      fontFamily:
        '"Inter", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
    },
    palette:
      mode === "dark"
        ? {
            mode: "dark",
            primary: { main: "#64b5f6" },
            background: { default: "#0f1624", paper: "#172033" },
          }
        : { mode: "light" },
  });
