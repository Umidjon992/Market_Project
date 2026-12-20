import { Button, Rating } from "@mui/material";
import { Link } from "react-router-dom";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  const url = `/product/${product.id}`;

  return (
    <div className={styles.productCard}>
      <FavoriteButton product={product} className={styles.cardFavorite} />

      {/* The picture and the title both open the product */}
      <Link to={url} className={styles.cardImageLink} tabIndex={-1}>
        <img
          className={styles.productCardImg}
          src={product.thumbnail}
          alt=""
          loading="lazy"
        />
      </Link>

      <h3 className={styles.cardTitle}>
        <Link to={url} title={product.title}>
          {product.title}
        </Link>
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
        to={url}
        variant="contained"
        size="small"
        fullWidth
        className={styles.cardButton}
      >
        Buy now
      </Button>
    </div>
  );
};

export default ProductCard;
