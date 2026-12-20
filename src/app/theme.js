import { createTheme } from "@mui/material/styles";

// MUI components use the same typeface as the rest of the site
// (see --font in styles/index.css)
const theme = createTheme({
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  },
});

export default theme;
