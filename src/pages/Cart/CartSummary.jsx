import { Link } from "react-router-dom";
import { Button, ButtonGroup } from "@mui/material";
import { formatPrice, getCartCount, getCartTotal } from "@/lib/cart";
import styles from "./Cart.module.css";

// Totals and the buttons to check out or empty the cart
const CartSummary = ({ items, onClear }) => (
  <div className={styles.summary}>
    <h2>Order Summary</h2>
    <div>
      <span>Total Items:</span> <strong>{getCartCount(items)}</strong>
    </div>
    <div>
      <span>Total Price:</span>{" "}
      <strong>{formatPrice(getCartTotal(items))}</strong>
    </div>

    <ButtonGroup sx={{ mt: 2 }}>
      <Button variant="contained" component={Link} to="/checkout">
        Checkout
      </Button>
      <Button color="error" onClick={onClear}>
        Clear All
      </Button>
    </ButtonGroup>
  </div>
);

export default CartSummary;
