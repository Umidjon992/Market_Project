import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@mui/material";
import { addOrder, clearCart } from "@/store/actions";
import { useForm } from "@/hooks/useForm";
import { formatPrice, getCartTotal } from "@/lib/cart";
import { useT } from "@/i18n";
import { buildOrder, getInitialForm, validate } from "./orderForm";
import CheckoutForm from "./CheckoutForm";
import OrderItems from "./OrderItems";
import OrderSuccess from "./OrderSuccess";
import styles from "./Checkout.module.css";

// Checkout: the delivery form next to the order, then a "thank you" screen.
// Only for logged-in users, so every order can be found in the profile.
const Checkout = () => {
  const t = useT();
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const form = useForm(getInitialForm(user), validate);
  const [order, setOrder] = useState(null); // set once the order is placed

  const total = getCartTotal(cart);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.check()) return;

    const newOrder = buildOrder({
      form: form.values,
      items: cart,
      total,
      user,
    });
    setOrder(newOrder);
    dispatch(addOrder(newOrder));
    dispatch(clearCart());
    window.scrollTo({ top: 0 });
  };

  // With something to order, logging in leads back here
  if (!user) {
    const login = cart.length > 0 ? "/login?next=/checkout" : "/login";
    return <Navigate to={login} replace />;
  }

  if (order) return <OrderSuccess order={order} />;

  // Nothing to order: the cart page explains what to do
  if (cart.length === 0) return <Navigate to="/cart" replace />;

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>{t("checkout.title")}</h1>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>{t("checkout.details")}</h2>
          <CheckoutForm
            form={form}
            submitLabel={t("checkout.place", { total: formatPrice(total) })}
            onSubmit={handleSubmit}
          />
        </div>

        <div className={styles.card}>
          <h2>{t("checkout.yourOrder")}</h2>
          <OrderItems items={cart} total={total} />

          <p className={styles.note}>{t("checkout.demoNote")}</p>

          <Button component={Link} to="/cart" sx={{ mt: 1 }}>
            {t("checkout.backToCart")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
