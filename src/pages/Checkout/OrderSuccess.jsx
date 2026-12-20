import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import OrderItems from "./OrderItems";
import styles from "./Checkout.module.css";

// "Thank you" screen shown right after an order is placed
const OrderSuccess = ({ order, showOrdersLink }) => (
  <div className={styles.wrapper}>
    <div className={`${styles.card} ${styles.success}`}>
      <CheckCircleIcon className={styles.successIcon} />
      <h1 className={styles.title}>Thank you, {order.name}!</h1>
      <p className={styles.orderNumber}>
        Your order <b>{order.number}</b> has been placed.
      </p>

      <OrderItems items={order.items} total={order.total} />

      <p className={styles.address}>
        Delivery to: {order.city}, {order.address}
        <br />
        Payment: {order.payment}
      </p>

      <Button component={Link} to="/product" variant="contained">
        Continue shopping
      </Button>
      {showOrdersLink && (
        <Button component={Link} to="/profile" sx={{ ml: 1 }}>
          My orders
        </Button>
      )}
    </div>
  </div>
);

export default OrderSuccess;
