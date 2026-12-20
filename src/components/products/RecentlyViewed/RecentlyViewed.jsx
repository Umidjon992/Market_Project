import { useSelector } from "react-redux";
import { useT } from "@/i18n";
import ProductCard from "../ProductCard/ProductCard";
import ProductGrid from "../ProductGrid/ProductGrid";
import styles from "./RecentlyViewed.module.css";

const SHOWN = 4;

// Products whose pages the visitor opened lately. `excludeId` hides the
// product that is on the screen right now. Renders nothing when empty.
const RecentlyViewed = ({ excludeId }) => {
  const t = useT();
  const products = useSelector((state) => state.recent)
    .filter((product) => product.id !== excludeId)
    .slice(0, SHOWN);

  if (products.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{t("recent.title")}</h2>
      <ProductGrid>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductGrid>
    </section>
  );
};

export default RecentlyViewed;
