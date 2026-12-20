import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, Snackbar } from "@mui/material";
import { addCart, clearCart, deleteCart, removeCart } from "@/store/actions";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import styles from "./Cart.module.css";

const TOAST_MS = 3000;

// The cart: the list of chosen products on the left, the totals on the right
const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [toast, setToast] = useState(null); // { message, severity }

  const handleIncrease = (item) => {
    dispatch(addCart(item));
    setToast({ message: `Added: "${item.title}"`, severity: "info" });
  };

  const handleDecrease = (item) => {
    dispatch(deleteCart(item));
    setToast({ message: `Removed: "${item.title}"`, severity: "error" });
  };

  const handleRemove = (item) => {
    dispatch(removeCart(item));
    setToast({ message: `Removed: "${item.title}"`, severity: "error" });
  };

  const handleClear = () => {
    dispatch(clearCart());
    setToast({ message: "Cart cleared!", severity: "error" });
  };

  return (
    <>
      {cart.length === 0 ? (
        <div className={styles.empty}>
          <h1 className={styles.emptyTitle}>Your Cart is Empty</h1>
          <p className={styles.emptyText}>
            Looks like you haven’t added anything yet.
          </p>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Go Shopping
          </Button>
        </div>
      ) : (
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

          <CartSummary items={cart} onClear={handleClear} />
        </div>
      )}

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
