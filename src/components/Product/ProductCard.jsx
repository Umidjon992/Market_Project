import { Button, Rating } from "@mui/material";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import styles from "./Product.module.css";

const ProductCard = ({ product }) => {
  return (
    <div className={styles.productCard}>
      <FavoriteButton product={product} className={styles.cardFavorite} />

      <img
        className={styles.productCardImg}
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
      />

      <h3>
        {product.title.length > 40
          ? `${product.title.slice(0, 40)}...`
          : product.title}
      </h3>

      {typeof product.rating === "number" && (
        <div className={styles.cardRating}>
          <Rating
            value={product.rating}
            precision={0.1}
            size="small"
            readOnly
          />
          <span>{product.rating.toFixed(1)}</span>
        </div>
      )}

      <p className={styles.cardPrice}>${product.price}</p>

      <Button
        component={Link}
        to={`/product/${product.id}`}
        variant="contained"
        size="small"
        fullWidth
      >
        Buy now
      </Button>
    </div>
  );
};

export default ProductCard;
