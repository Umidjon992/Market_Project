import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button, ButtonGroup, Rating } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { addCart } from "@/store/actions";
import { formatPrice } from "@/lib/cart";
import { getDiscount, getMaxQty } from "@/lib/product";
import { useCategoryLabel, useT } from "@/i18n";
import { FavoriteButton } from "@/components/products";
import styles from "./ProductPage.module.css";

// Name, price, stock, delivery facts and the "Add to Cart" controls.
// `onAdded(qty)` is called after the product went into the cart.
const ProductInfo = ({ product, onAdded }) => {
  const t = useT();
  const categoryName = useCategoryLabel();
  const dispatch = useDispatch();
  const inCart = useSelector(
    (state) => state.cart.find((item) => item.id === product.id)?.qty || 0,
  );
  const [qty, setQty] = useState(1);

  const stock = getMaxQty(product);
  const inStock = stock > 0;
  // What can still be added on top of what is already in the cart
  const canAdd = Math.max(stock - inCart, 0);
  const discount = getDiscount(product);
  const reviewCount = (product.reviews || []).length;
  const facts = [
    product.shippingInformation,
    product.warrantyInformation,
    product.returnPolicy,
  ].filter(Boolean);

  const handleAdd = () => {
    const amount = Math.min(qty, canAdd);
    dispatch(addCart(product, amount));
    onAdded(amount);
    setQty(1);
  };

  return (
    <div className={styles.detailsRight}>
      {product.brand && <p className={styles.brand}>{product.brand}</p>}

      <div className={styles.titleRow}>
        <h2>{product.title}</h2>
        <FavoriteButton product={product} />
      </div>

      {typeof product.rating === "number" && (
        <div className={styles.ratingRow}>
          <Rating value={product.rating} precision={0.1} readOnly />
          <span>
            {product.rating.toFixed(1)} ·{" "}
            {t("product.reviewCount", { count: reviewCount })}
          </span>
        </div>
      )}

      <div className={styles.priceRow}>
        <h3 className={styles.price}>{formatPrice(product.price)}</h3>
        {discount && (
          <>
            <s className={styles.oldPrice}>{formatPrice(discount.oldPrice)}</s>
            <span className={styles.discount}>−{discount.percent}%</span>
          </>
        )}
      </div>

      <p className={styles.category}>
        {t("product.category")}: {categoryName(product.category)}
      </p>

      <p className={inStock ? styles.inStock : styles.outOfStock}>
        {inStock
          ? Number.isFinite(stock)
            ? t("product.inStockCount", { count: stock })
            : t("product.inStock")
          : t("product.outOfStock")}
      </p>

      <p className={styles.description}>{product.description}</p>

      <ul className={styles.facts}>
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      <div className={styles.qtyRow}>
        <span>{t("product.quantity")}</span>
        <ButtonGroup size="small">
          <Button
            aria-label={t("cart.decrease")}
            disabled={qty <= 1}
            onClick={() => setQty(qty - 1)}
          >
            -
          </Button>
          <Button disableRipple sx={{ pointerEvents: "none" }}>
            {qty}
          </Button>
          <Button
            aria-label={t("cart.increase")}
            disabled={qty >= canAdd}
            onClick={() => setQty(qty + 1)}
          >
            +
          </Button>
        </ButtonGroup>
      </div>

      {inCart > 0 && (
        <p className={styles.cartNote}>
          {canAdd === 0
            ? t("product.allInCart", { count: inCart })
            : t("product.alreadyInCart", { count: inCart })}
        </p>
      )}

      <div className={styles.actions}>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddShoppingCartIcon />}
          onClick={handleAdd}
          disabled={canAdd === 0}
        >
          {t("product.addToCart")}
        </Button>
        <Button variant="outlined" size="large" component={Link} to="/cart">
          {t("product.goToCart")}
        </Button>
      </div>
    </div>
  );
};

export default ProductInfo;
