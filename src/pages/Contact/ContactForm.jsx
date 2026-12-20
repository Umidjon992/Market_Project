import { useState } from "react";
import { Alert, Button, Snackbar, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useForm } from "@/hooks/useForm";
import { EMPTY_MESSAGE, MESSAGE_MAX, validate } from "./messageForm";
import styles from "./Contact.module.css";

const TOAST_MS = 6000;

// "Send us a message". Demo store: the message is checked but sent nowhere.
const ContactForm = () => {
  const form = useForm(EMPTY_MESSAGE, validate);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.check()) return;

    setSent(true);
    form.reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.heading}>Send us a message</h2>

      <div className={styles.formGrid}>
        <TextField
          label="Full name"
          autoComplete="name"
          {...form.field("name")}
        />
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          {...form.field("email")}
        />
        <div className={styles.fullWidth}>
          <TextField label="Subject" {...form.field("subject")} />
        </div>
        <div className={styles.fullWidth}>
          <TextField
            label="Message"
            multiline
            rows={6}
            {...form.field("message")}
            helperText={
              form.errors.message ||
              `${form.values.message.length} / ${MESSAGE_MAX}`
            }
            slotProps={{ htmlInput: { maxLength: MESSAGE_MAX } }}
          />
        </div>
        <div className={styles.fullWidth}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<SendIcon />}
          >
            Send message
          </Button>
        </div>
      </div>

      <Snackbar
        open={sent}
        autoHideDuration={TOAST_MS}
        onClose={() => setSent(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setSent(false)} severity="success">
          Thank you for your message! We&apos;ll get back to you soon.
        </Alert>
      </Snackbar>
    </form>
  );
};

export default ContactForm;
