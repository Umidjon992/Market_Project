import { useState } from "react";
import {
  TextField,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addOrder, clearCart } from "../../redux/actions";
import styles from "./Checkout.module.css";

const PAYMENTS = [
  { value: "cash", label: "Cash on delivery" },
  { value: "card", label: "Card on delivery" },
];

const getTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);

const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Enter your name";
  if (!/^\+?[\d\s()-]{7,}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number";
  }
  if (form.city.trim().length < 2) errors.city = "Enter your city";
  if (form.address.trim().length < 5) errors.address = "Enter your address";
  return errors;
};

const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : "",
    phone: "",
    city: "",
    address: "",
    comment: "",
    payment: "cash",
  });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Demo store: there is no backend, so the order only lives on this screen
    const newOrder = {
      number: `FE-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      username: user ? user.username : null,
      items: cart.map(({ id, title, price, qty, thumbnail }) => ({
        id,
        title,
        price,
        qty,
        thumbnail,
      })),
      total: getTotal(cart),
      name: form.name.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      payment: PAYMENTS.find((p) => p.value === form.payment).label,
    };
    setOrder(newOrder);
    dispatch(addOrder(newOrder));
    dispatch(clearCart());
    window.scrollTo({ top: 0 });
  };

  if (order) {
    return (
      <div className={styles.wrapper}>
        <div className={`${styles.card} ${styles.success}`}>
          <CheckCircleIcon className={styles.successIcon} />
          <h1 className={styles.title}>Thank you, {order.name}!</h1>
          <p className={styles.orderNumber}>
            Your order <b>{order.number}</b> has been placed.
          </p>

          {order.items.map((item) => (
            <div className={styles.item} key={item.id}>
              <span>
                {item.title} × {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className={styles.total}>
            <span>Total</span>
            <span>${order.total}</span>
          </div>

          <p className={styles.address}>
            Delivery to: {order.city}, {order.address}
            <br />
            Payment: {order.payment}
          </p>

          <Button component={Link} to="/product" variant="contained">
            Continue shopping
          </Button>
          {user && (
            <Button component={Link} to="/profile" sx={{ ml: 1 }}>
              My orders
            </Button>
          )}
        </div>
      </div>
    );
  }

  if (cart.length === 0) return <Navigate to="/cart" replace />;

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2>Delivery details</h2>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.row}>
              <TextField
                required
                fullWidth
                label="Full Name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                error={Boolean(errors.name)}
                helperText={errors.name}
              />
              <TextField
                required
                fullWidth
                label="Phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                error={Boolean(errors.phone)}
                helperText={errors.phone}
              />
            </div>

            <TextField
              required
              fullWidth
              label="City"
              name="city"
              autoComplete="address-level2"
              value={form.city}
              onChange={handleChange}
              error={Boolean(errors.city)}
              helperText={errors.city}
            />
            <TextField
              required
              fullWidth
              label="Address"
              name="address"
              autoComplete="street-address"
              value={form.address}
              onChange={handleChange}
              error={Boolean(errors.address)}
              helperText={errors.address}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Comment for the courier"
              name="comment"
              value={form.comment}
              onChange={handleChange}
            />

            <FormControl>
              <FormLabel id="payment-label">Payment method</FormLabel>
              <RadioGroup
                aria-labelledby="payment-label"
                name="payment"
                value={form.payment}
                onChange={handleChange}
              >
                {PAYMENTS.map((p) => (
                  <FormControlLabel
                    key={p.value}
                    value={p.value}
                    control={<Radio />}
                    label={p.label}
                  />
                ))}
              </RadioGroup>
            </FormControl>

            <Button type="submit" variant="contained" size="large">
              Place order · ${getTotal(cart)}
            </Button>
          </form>
        </div>

        <div className={styles.card}>
          <h2>Your order</h2>

          {cart.map((item) => (
            <div className={styles.item} key={item.id}>
              <span>
                {item.title} × {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <div className={styles.total}>
            <span>Total</span>
            <span>${getTotal(cart)}</span>
          </div>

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
