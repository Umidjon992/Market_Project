import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useT } from "@/i18n";
import OrderItems from "./OrderItems";
import { paymentKey } from "./orderForm";
import styles from "./Checkout.module.css";

// "Thank you" screen shown right after an order is placed
const OrderSuccess = ({ order }) => {
  const t = useT();
  const payment = paymentKey(order.payment);

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} ${styles.success}`}>
        <CheckCircleIcon className={styles.successIcon} />
        <h1 className={styles.title}>
          {t("checkout.thanks", { name: order.name })}
        </h1>
        <p className={styles.orderNumber}>
          {t("checkout.placed")} <b>{order.number}</b>
        </p>

        <OrderItems items={order.items} total={order.total} />

        <p className={styles.address}>
          {t("checkout.deliveryTo")}: {order.city}, {order.address}
          <br />
          {t("checkout.paymentLine")}: {payment ? t(payment) : order.payment}
        </p>

        <Button component={Link} to="/product" variant="contained">
          {t("checkout.continue")}
        </Button>
        <Button component={Link} to="/profile" sx={{ ml: 1 }}>
          {t("checkout.myOrders")}
        </Button>
      </div>
    </div>
  );
};

export default OrderSuccess;
