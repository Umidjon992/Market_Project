import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useT } from "@/i18n";
import { PageContainer } from "@/components/ui";
import { ProductCard, ProductGrid } from "@/components/products";
import styles from "./Favorites.module.css";

// Products the user marked with a heart
const Favorites = () => {
  const t = useT();
  const favorites = useSelector((state) => state.favorites);

  return (
    <PageContainer>
      <h1>{t("favorites.title")}</h1>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <p>{t("favorites.empty")}</p>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: 2 }}
          >
            {t("common.browse")}
          </Button>
        </div>
      ) : (
        <ProductGrid>
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      )}
    </PageContainer>
  );
};

export default Favorites;
