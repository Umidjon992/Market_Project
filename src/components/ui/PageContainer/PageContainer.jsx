import styles from "./PageContainer.module.css";

// Centered column with room for the fixed header above it
const PageContainer = ({ children, className = "", ...rest }) => (
  <div className={`${styles.container} ${className}`} {...rest}>
    {children}
  </div>
);

export default PageContainer;
