import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
} from "@mui/material";
import { addCart, clearCart, deleteCart, removeCart } from "@/store/actions";
import { getCartCount } from "@/lib/cart";
import { useT } from "@/i18n";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import styles from "./Cart.module.css";

const TOAST_MS = 3000;

// The cart: the list of chosen products on the left, the totals on the right
const Cart = () => {
  const t = useT();
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [toast, setToast] = useState(null); // { message, severity }
  const [confirmClear, setConfirmClear] = useState(false);

  const handleIncrease = (item) => {
    dispatch(addCart(item));
    setToast({
      message: t("cart.added", { title: item.title }),
      severity: "info",
    });
  };

  const handleDecrease = (item) => {
    dispatch(deleteCart(item));
    setToast({
      message: t("cart.removed", { title: item.title }),
      severity: "error",
    });
  };

  const handleRemove = (item) => {
    dispatch(removeCart(item));
    setToast({
      message: t("cart.removed", { title: item.title }),
      severity: "error",
    });
  };

  const handleClear = () => {
    setConfirmClear(false);
    dispatch(clearCart());
    setToast({ message: t("cart.cleared"), severity: "error" });
  };

  return (
    <>
      {cart.length === 0 ? (
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>{t("cart.emptyTitle")}</h1>
          <p className={styles.emptyText}>{t("cart.emptyText")}</p>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: 2 }}
          >
            {t("cart.goShopping")}
          </Button>
        </div>
      ) : (
        <div className={styles.page}>
          <h1 className={styles.heading}>
            {t("title.cart")} <span>{getCartCount(cart)}</span>
          </h1>

          <div className={styles.wrapper}>
            <div className={styles.items}>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <CartSummary items={cart} onClear={() => setConfirmClear(true)} />
          </div>
        </div>
      )}

      {/* Emptying the cart cannot be undone, so it asks first */}
      <Dialog open={confirmClear} onClose={() => setConfirmClear(false)}>
        <DialogTitle>{t("cart.clearTitle")}</DialogTitle>
        <DialogContent>
          <DialogContentText>{t("cart.clearText")}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmClear(false)}>
            {t("common.cancel")}
          </Button>
          <Button color="error" onClick={handleClear}>
            {t("cart.clearConfirm")}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={TOAST_MS}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast(null)}
          severity={toast?.severity || "info"}
          variant="filled"
        >
          {toast?.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Cart;
