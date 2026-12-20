import { Link } from "react-router-dom";
import { Button, ButtonGroup } from "@mui/material";
import { formatPrice, getCartCount, getCartTotal } from "@/lib/cart";
import { useT } from "@/i18n";
import styles from "./Cart.module.css";

// Totals and the buttons to check out or empty the cart
const CartSummary = ({ items, onClear }) => {
  const t = useT();

  return (
    <div className={styles.summary}>
      <h2>{t("cart.summary")}</h2>
      <div>
        <span>{t("cart.totalItems")}</span>{" "}
        <strong>{getCartCount(items)}</strong>
      </div>
      <div>
        <span>{t("cart.totalPrice")}</span>{" "}
        <strong>{formatPrice(getCartTotal(items))}</strong>
      </div>

      <ButtonGroup sx={{ mt: 2 }}>
        <Button variant="contained" component={Link} to="/checkout">
          {t("cart.checkout")}
        </Button>
        <Button color="error" onClick={onClear}>
          {t("cart.clearAll")}
        </Button>
      </ButtonGroup>
    </div>
  );
};

export default CartSummary;
