import {
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { useT } from "@/i18n";
import { PAYMENTS } from "./orderForm";
import styles from "./Checkout.module.css";

// Delivery details and the payment method. `form` comes from useForm.
const CheckoutForm = ({ form, submitLabel, onSubmit }) => {
  const t = useT();

  return (
    <form onSubmit={onSubmit} className={styles.form} noValidate>
      <div className={styles.row}>
        <TextField
          required
          label={t("checkout.name")}
          autoComplete="name"
          {...form.field("name")}
        />
        <TextField
          required
          label={t("checkout.phone")}
          type="tel"
          autoComplete="tel"
          {...form.field("phone")}
        />
      </div>

      <TextField
        required
        label={t("checkout.city")}
        autoComplete="address-level2"
        {...form.field("city")}
      />
      <TextField
        required
        label={t("checkout.address")}
        autoComplete="street-address"
        {...form.field("address")}
      />
      <TextField
        multiline
        rows={3}
        label={t("checkout.comment")}
        {...form.field("comment")}
      />

      <FormControl>
        <FormLabel id="payment-label">{t("checkout.payment")}</FormLabel>
        <RadioGroup
          aria-labelledby="payment-label"
          name="payment"
          value={form.values.payment}
          onChange={form.handleChange}
        >
          {PAYMENTS.map((payment) => (
            <FormControlLabel
              key={payment}
              value={payment}
              control={<Radio />}
              label={t(`payment.${payment}`)}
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
