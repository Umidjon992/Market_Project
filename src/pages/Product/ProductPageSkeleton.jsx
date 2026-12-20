import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./ProductPage.module.css";

// Grey placeholder shown while the product is loading
const ProductPageSkeleton = () => (
  <div className={styles.productDetails}>
    <div>
      <Skeleton height={350} width={350} />
    </div>

    <div className={styles.detailsRight}>
      <Skeleton height={40} width="80%" style={{ marginBottom: 15 }} />
      <Skeleton height={30} width="30%" style={{ marginBottom: 10 }} />
      <Skeleton height={20} width="40%" style={{ marginBottom: 20 }} />
      <Skeleton height={15} count={6} style={{ marginBottom: 8 }} />
      <div style={{ display: "flex", gap: "15px", marginTop: "25px" }}>
        <Skeleton height={40} width={150} />
        <Skeleton height={40} width={150} />
      </div>
    </div>
  </div>
);

export default ProductPageSkeleton;
