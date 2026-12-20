import { formatPrice } from "@/lib/cart";
import { useT } from "@/i18n";
import styles from "./Checkout.module.css";

// The products of an order with the sum under them
const OrderItems = ({ items, total }) => {
  const t = useT();

  return (
    <>
      {items.map((item) => (
        <div className={styles.item} key={item.id}>
          <span>
            {item.title} × {item.qty}
          </span>
          <span>{formatPrice(item.price * item.qty)}</span>
        </div>
      ))}

      <div className={styles.total}>
        <span>{t("checkout.total")}</span>
        <span>{formatPrice(total)}</span>
      </div>
    </>
  );
};

export default OrderItems;
