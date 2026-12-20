import { CircularProgress } from "@mui/material";

// Shown while the code of a page is being downloaded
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

export default PageLoader;
