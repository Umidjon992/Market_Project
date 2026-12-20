import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./ProductCard.module.css";

// Grey placeholder with the shape of a product card
const ProductCardSkeleton = () => (
  <div className={styles.productCard}>
    <Skeleton height={180} />
    <Skeleton height={20} style={{ marginTop: 10 }} />
    <Skeleton height={20} width={80} />
    <Skeleton height={36} style={{ marginTop: 10 }} />
  </div>
);

export default ProductCardSkeleton;
