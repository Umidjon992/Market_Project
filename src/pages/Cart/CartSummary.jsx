import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import { formatPrice, getCartCount, getCartTotal } from "@/lib/cart";
import { useT } from "@/i18n";
import styles from "./Cart.module.css";

// Totals and the buttons to check out or empty the cart
const CartSummary = ({ items, onClear }) => {
  const t = useT();

  return (
    <div className={styles.summary}>
      <h2>{t("cart.summary")}</h2>
      <div className={styles.row}>
        <span>{t("cart.totalItems")}</span>
        <strong>{getCartCount(items)}</strong>
      </div>
      <div className={`${styles.row} ${styles.total}`}>
        <span>{t("cart.totalPrice")}</span>
        <strong>{formatPrice(getCartTotal(items))}</strong>
      </div>

      <Button
        variant="contained"
        size="large"
        fullWidth
        component={Link}
        to="/checkout"
        sx={{ mt: 2.5, borderRadius: 999 }}
      >
        {t("cart.checkout")}
      </Button>
      <Button color="error" fullWidth onClick={onClear} sx={{ mt: 1 }}>
        {t("cart.clearAll")}
      </Button>
    </div>
  );
};

export default CartSummary;
