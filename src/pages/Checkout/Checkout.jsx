import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@mui/material";
import { addOrder, clearCart } from "@/store/actions";
import { formatPrice, getCartTotal } from "@/lib/cart";
import { buildOrder, getInitialForm, validate } from "./orderForm";
import CheckoutForm from "./CheckoutForm";
import OrderItems from "./OrderItems";
import OrderSuccess from "./OrderSuccess";
import styles from "./Checkout.module.css";

// Checkout: the delivery form next to the order, then a "thank you" screen
const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [form, setForm] = useState(() => getInitialForm(user));
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null); // set once the order is placed

  const total = getCartTotal(cart);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const newOrder = buildOrder({ form, items: cart, total, user });
    setOrder(newOrder);
    dispatch(addOrder(newOrder));
    dispatch(clearCart());
    window.scrollTo({ top: 0 });
  };

  if (order) {
    return <OrderSuccess order={order} showOrdersLink={Boolean(user)} />;
  }

  // Nothing to order: the cart page explains what to do
  if (cart.length === 0) return <Navigate to="/cart" replace />;

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>Delivery details</h2>
          <CheckoutForm
            form={form}
            errors={errors}
            submitLabel={`Place order · ${formatPrice(total)}`}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        </div>

        <div className={styles.card}>
          <h2>Your order</h2>
          <OrderItems items={cart} total={total} />

          <p className={styles.note}>
            Demo store: no real order is sent and nothing is charged.
          </p>

          <Button component={Link} to="/cart" sx={{ mt: 1 }}>
            Back to cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
