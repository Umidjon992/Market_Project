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

// Delivery details and the payment method
const CheckoutForm = ({ form, errors, submitLabel, onChange, onSubmit }) => {
  // Props shared by every text field
  const field = (name) => ({
    name,
    value: form[name],
    onChange,
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
  });

  return (
    <form onSubmit={onSubmit} className={styles.form} noValidate>
      <div className={styles.row}>
        <TextField
          required
          label="Full Name"
          autoComplete="name"
          {...field("name")}
        />
        <TextField
          required
          label="Phone"
          type="tel"
          autoComplete="tel"
          {...field("phone")}
        />
      </div>

      <TextField
        required
        label="City"
        autoComplete="address-level2"
        {...field("city")}
      />
      <TextField
        required
        label="Address"
        autoComplete="street-address"
        {...field("address")}
      />
      <TextField
        multiline
        rows={3}
        label="Comment for the courier"
        {...field("comment")}
      />

      <FormControl>
        <FormLabel id="payment-label">Payment method</FormLabel>
        <RadioGroup
          aria-labelledby="payment-label"
          name="payment"
          value={form.payment}
          onChange={onChange}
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
};

export default CheckoutForm;
