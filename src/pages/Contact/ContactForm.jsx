import { useState } from "react";
import { Alert, Button, Snackbar, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useForm } from "@/hooks/useForm";
import { useT } from "@/i18n";
import { EMPTY_MESSAGE, MESSAGE_MAX, validate } from "./messageForm";
import styles from "./Contact.module.css";

const TOAST_MS = 6000;

// "Send us a message". Demo store: the message is checked but sent nowhere.
const ContactForm = () => {
  const t = useT();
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
      <h2 className={styles.heading}>{t("contact.formTitle")}</h2>

      <div className={styles.formGrid}>
        <TextField
          label={t("contact.name")}
          autoComplete="name"
          {...form.field("name")}
        />
        <TextField
          label={t("auth.email")}
          type="email"
          autoComplete="email"
          {...form.field("email")}
        />
        <div className={styles.fullWidth}>
          <TextField label={t("contact.subject")} {...form.field("subject")} />
        </div>
        <div className={styles.fullWidth}>
          <TextField
            label={t("contact.message")}
            multiline
            rows={6}
            {...form.field("message")}
            helperText={
              form.errorText("message") ||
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
            {t("contact.send")}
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
          {t("contact.sent")}
        </Alert>
      </Snackbar>
    </form>
  );
};

export default ContactForm;
