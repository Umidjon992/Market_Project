import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button, Rating } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { addCart } from "@/store/actions";
import { formatPrice } from "@/lib/cart";
import { getDiscount, getMaxQty } from "@/lib/product";
import { useT } from "@/i18n";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import styles from "./ProductCard.module.css";

// A product in a grid: picture, name, rating, price and "Add to cart"
const ProductCard = ({ product }) => {
  const t = useT();
  const dispatch = useDispatch();
  const inCart = useSelector(
    (state) => state.cart.find((item) => item.id === product.id)?.qty || 0,
  );

  const url = `/product/${product.id}`;
  const discount = getDiscount(product);
  const maxQty = getMaxQty(product);
  const soldOut = maxQty === 0;

  let buttonText = t("card.addToCart");
  if (soldOut) buttonText = t("product.outOfStock");
  else if (inCart > 0) buttonText = t("card.inCart", { count: inCart });

  return (
    <div className={styles.productCard}>
      {discount && (
        <span className={styles.cardDiscount}>−{discount.percent}%</span>
      )}
      <FavoriteButton product={product} className={styles.cardFavorite} />

      {/* The picture and the title both open the product */}
      <Link to={url} className={styles.cardImageLink} tabIndex={-1}>
        <img
          className={styles.productCardImg}
          src={product.thumbnail}
          alt=""
          width="300"
          height="180"
          loading="lazy"
          decoding="async"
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

      <p className={styles.cardPrice}>
        {formatPrice(product.price)}
        {discount && (
          <s className={styles.cardOldPrice}>
            {formatPrice(discount.oldPrice)}
          </s>
        )}
      </p>

      <Button
        variant={inCart > 0 ? "outlined" : "contained"}
        size="small"
        fullWidth
        className={styles.cardButton}
        startIcon={<AddShoppingCartIcon />}
        disabled={soldOut || inCart >= maxQty}
        onClick={() => dispatch(addCart(product))}
      >
        {buttonText}
      </Button>
    </div>
  );
};

export default ProductCard;
