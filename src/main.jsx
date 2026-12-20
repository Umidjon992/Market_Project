import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import { Provider } from "react-redux";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { store } from "./store/store.js";

// MUI components use the same typeface as the rest of the site (index.css)
const theme = createTheme({
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  },
});

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </Provider>
  </BrowserRouter>
);
