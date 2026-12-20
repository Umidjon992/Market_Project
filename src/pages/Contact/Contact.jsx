import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Button,
  Snackbar,
  TextField,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import { PageHero } from "@/components/ui";
import styles from "./Contact.module.css";

const CONTACTS = [
  {
    icon: <PhoneOutlinedIcon />,
    name: "Phone",
    info: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: <EmailOutlinedIcon />,
    name: "Email",
    info: "info@fastexpress.com",
    href: "mailto:info@fastexpress.com",
  },
  {
    icon: <PlaceOutlinedIcon />,
    name: "Address",
    info: "123 Express Street, Business District",
  },
  {
    icon: <AccessTimeOutlinedIcon />,
    name: "Working hours",
    info: "Mon–Sat, 9:00 – 20:00",
  },
];

const FAQ = [
  {
    question: "How can I pay for an order?",
    answer:
      "You pay the courier when the order arrives, by cash or by card. Nothing is charged on the site.",
  },
  {
    question: "Where can I see my orders?",
    answer:
      "Log in and open your profile: every order you placed is listed there with its number, date and total.",
  },
  {
    question: "Can I return a product?",
    answer:
      "Yes. The return policy is shown on each product page, next to the delivery and warranty information.",
  },
  {
    question: "Will my cart be saved if I close the page?",
    answer:
      "Yes, the cart and your favorites are kept in this browser, so they are still there when you come back.",
  },
];

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;

const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!form.email.trim()) errors.email = "Enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "This email does not look right";
  if (!form.subject.trim()) errors.subject = "Enter a subject";
  if (form.message.trim().length < MESSAGE_MIN)
    errors.message = `Write at least ${MESSAGE_MIN} characters`;
  return errors;
};

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // The error under a field goes away as soon as the user edits it
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSent(true);
    setFormData(EMPTY_FORM);
  };

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange,
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
    variant: "outlined",
  });

  return (
    <div className={styles.page}>
      <PageHero
        label="Contact"
        title="Get in"
        accent="touch"
        subtitle="A question about an order, delivery or a product? Write to us and we will help."
      />

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Contact details */}
          <div className={styles.info}>
            <h2 className={styles.heading}>Contact details</h2>
            {CONTACTS.map((item) => (
              <div key={item.name} className={styles.infoCard}>
                <span className={styles.infoIcon}>{item.icon}</span>
                <div>
                  <h3>{item.name}</h3>
                  {item.href ? (
                    <a href={item.href}>{item.info}</a>
                  ) : (
                    <p>{item.info}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message form */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <h2 className={styles.heading}>Send us a message</h2>

            <div className={styles.formGrid}>
              <TextField
                label="Full name"
                autoComplete="name"
                {...field("name")}
              />
              <TextField
                label="Email address"
                type="email"
                autoComplete="email"
                {...field("email")}
              />
              <div className={styles.fullWidth}>
                <TextField label="Subject" {...field("subject")} />
              </div>
              <div className={styles.fullWidth}>
                <TextField
                  label="Message"
                  multiline
                  rows={6}
                  {...field("message")}
                  helperText={
                    errors.message ||
                    `${formData.message.length} / ${MESSAGE_MAX}`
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
          </form>
        </div>

        {/* Frequent questions */}
        <section className={styles.faq}>
          <h2 className={styles.heading}>Frequent questions</h2>
          {FAQ.map((item) => (
            <Accordion
              key={item.question}
              disableGutters
              elevation={0}
              className={styles.faqItem}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <span className={styles.question}>{item.question}</span>
              </AccordionSummary>
              <AccordionDetails className={styles.answer}>
                {item.answer}
              </AccordionDetails>
            </Accordion>
          ))}
        </section>
      </div>

      <Snackbar
        open={sent}
        autoHideDuration={6000}
        onClose={() => setSent(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setSent(false)} severity="success">
          Thank you for your message! We&apos;ll get back to you soon.
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Contact;
