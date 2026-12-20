import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button, ButtonGroup, Rating } from "@mui/material";
import { addCart } from "@/store/actions";
import { FavoriteButton } from "@/components/products";
import styles from "./ProductPage.module.css";

// Name, price, stock, delivery facts and the "Add to Cart" controls.
// `onAdded(qty)` is called after the product went into the cart.
const ProductInfo = ({ product, onAdded }) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const inStock = product.stock > 0;
  const maxQty = inStock ? product.stock : 1;
  const reviewCount = (product.reviews || []).length;
  const facts = [
    product.shippingInformation,
    product.warrantyInformation,
    product.returnPolicy,
  ].filter(Boolean);

  const handleAdd = () => {
    dispatch(addCart(product, qty));
    onAdded(qty);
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
            {product.rating.toFixed(1)} · {reviewCount} reviews
          </span>
        </div>
      )}

      <h3 className={styles.price}>${product.price}</h3>
      <p className={styles.category}>Category: {product.category}</p>

      {product.availabilityStatus && (
        <p className={inStock ? styles.inStock : styles.outOfStock}>
          {product.availabilityStatus}
          {inStock && ` · ${product.stock} left`}
        </p>
      )}

      <p className={styles.description}>{product.description}</p>

      <ul className={styles.facts}>
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      <div className={styles.qtyRow}>
        <span>Quantity</span>
        <ButtonGroup size="small">
          <Button
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty(qty - 1)}
          >
            -
          </Button>
          <Button disableRipple sx={{ pointerEvents: "none" }}>
            {qty}
          </Button>
          <Button
            aria-label="Increase quantity"
            disabled={qty >= maxQty}
            onClick={() => setQty(qty + 1)}
          >
            +
          </Button>
        </ButtonGroup>
      </div>

      <ButtonGroup variant="outlined" sx={{ mt: "14px" }}>
        <Button onClick={handleAdd} disabled={!inStock}>
          Add to Cart
        </Button>
        <Button component={Link} to="/cart">
          Go to Cart
        </Button>
      </ButtonGroup>
    </div>
  );
};

export default ProductInfo;
