import {
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { PAYMENTS } from "./orderForm";
import styles from "./Checkout.module.css";

// Delivery details and the payment method. `form` comes from useForm.
const CheckoutForm = ({ form, submitLabel, onSubmit }) => (
  <form onSubmit={onSubmit} className={styles.form} noValidate>
    <div className={styles.row}>
      <TextField
        required
        label="Full Name"
        autoComplete="name"
        {...form.field("name")}
      />
      <TextField
        required
        label="Phone"
        type="tel"
        autoComplete="tel"
        {...form.field("phone")}
      />
    </div>

    <TextField
      required
      label="City"
      autoComplete="address-level2"
      {...form.field("city")}
    />
    <TextField
      required
      label="Address"
      autoComplete="street-address"
      {...form.field("address")}
    />
    <TextField
      multiline
      rows={3}
      label="Comment for the courier"
      {...form.field("comment")}
    />

    <FormControl>
      <FormLabel id="payment-label">Payment method</FormLabel>
      <RadioGroup
        aria-labelledby="payment-label"
        name="payment"
        value={form.values.payment}
        onChange={form.handleChange}
      >
        {PAYMENTS.map((payment) => (
          <FormControlLabel
            key={payment.value}
            value={payment.value}
            control={<Radio />}
            label={payment.label}
          />
        ))}
      </RadioGroup>
    </FormControl>

    <Button type="submit" variant="contained" size="large">
      {submitLabel}
    </Button>
  </form>
);

export default CheckoutForm;
