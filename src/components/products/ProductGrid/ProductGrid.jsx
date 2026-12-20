import styles from "./ProductGrid.module.css";

// Responsive grid for product cards
const ProductGrid = ({ children }) => (
  <div className={styles.products}>{children}</div>
);

export default ProductGrid;
