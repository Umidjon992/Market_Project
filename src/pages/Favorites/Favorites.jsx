import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { PageContainer } from "@/components/ui";
import { ProductCard, ProductGrid } from "@/components/products";
import styles from "./Favorites.module.css";

// Products the user marked with a heart
const Favorites = () => {
  const favorites = useSelector((state) => state.favorites);

  return (
    <PageContainer>
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <p>
            You have no favorites yet. Tap the heart on a product to save it.
          </p>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Browse products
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
