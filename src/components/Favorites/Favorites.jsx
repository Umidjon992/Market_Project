import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductCard from "../Product/ProductCard";
import styles from "../Product/Product.module.css";

const Favorites = () => {
  const favorites = useSelector((state) => state.favorites);

  return (
    <div className={styles.container} style={{ minHeight: "78.7vh" }}>
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <div className={styles.notFound}>
          <p>You have no favorites yet. Tap the heart on a product to save it.</p>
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
        <div className={styles.products}>
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
