import { formatPrice } from "@/lib/cart";
import styles from "./Checkout.module.css";

// The products of an order with the sum under them
const OrderItems = ({ items, total }) => (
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
      <span>Total</span>
      <span>{formatPrice(total)}</span>
    </div>
  </>
);

export default OrderItems;
