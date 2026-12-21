import { Link } from "react-router-dom";
import { Button, ButtonGroup, IconButton } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { formatPrice } from "@/lib/cart";
import { getMaxQty } from "@/lib/product";
import { useT } from "@/i18n";
import styles from "./Cart.module.css";

// One line of the cart: picture, name, price, quantity buttons and a bin.
// "−" stops at one piece (the bin removes the line), "+" stops at the stock.
const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  const t = useT();
  const atMax = item.qty >= getMaxQty(item);

  return (
    <div className={styles.item}>
      <img
        src={item.thumbnail}
        alt=""
        width="130"
        height="130"
        loading="lazy"
        className={styles.image}
      />

      <div className={styles.info}>
        <h3>
          <Link to={`/product/${item.id}`}>{item.title}</Link>
        </h3>
        <p className={styles.unitPrice}>
          {formatPrice(item.price)} × {item.qty}
        </p>

        <ButtonGroup size="small" sx={{ mt: 1.5 }}>
          <Button
            aria-label={t("cart.decrease")}
            disabled={item.qty <= 1}
            onClick={() => onDecrease(item)}
          >
            -
          </Button>
          <Button disableRipple sx={{ pointerEvents: "none" }}>
            {item.qty}
          </Button>
          <Button
            aria-label={t("cart.increase")}
            disabled={atMax}
            onClick={() => onIncrease(item)}
          >
            +
          </Button>
        </ButtonGroup>

        {atMax && (
          <p className={styles.stockNote}>
            {t("cart.maxStock", { count: item.qty })}
          </p>
        )}
      </div>

      <div className={styles.side}>
        <IconButton
          className={styles.remove}
          aria-label={t("cart.removeItem", { title: item.title })}
          onClick={() => onRemove(item)}
        >
          <DeleteOutlineIcon />
        </IconButton>
        <strong className={styles.lineTotal}>
          {formatPrice(item.price * item.qty)}
        </strong>
      </div>
    </div>
  );
};

export default CartItem;
