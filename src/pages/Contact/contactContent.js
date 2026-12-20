import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

// Texts of the Contact page: change them here, not in the markup

export const CONTACTS = [
  {
    Icon: PhoneOutlinedIcon,
    name: "Phone",
    info: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    Icon: EmailOutlinedIcon,
    name: "Email",
    info: "info@fastexpress.com",
    href: "mailto:info@fastexpress.com",
  },
  {
    Icon: PlaceOutlinedIcon,
    name: "Address",
    info: "123 Express Street, Business District",
  },
  {
    Icon: AccessTimeOutlinedIcon,
    name: "Working hours",
    info: "Mon–Sat, 9:00 – 20:00",
  },
];

export const FAQ = [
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
