import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

// What the Contact page shows. The names and the texts that depend on the
// language are in the dictionaries (src/i18n): "contact.<key>" for a card,
// "contact.faq.<key>.q" / ".a" for a question.

export const CONTACTS = [
  {
    key: "phone",
    Icon: PhoneOutlinedIcon,
    info: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    key: "email",
    Icon: EmailOutlinedIcon,
    info: "info@fastexpress.com",
    href: "mailto:info@fastexpress.com",
  },
  { key: "address", Icon: PlaceOutlinedIcon, infoKey: "contact.addressText" },
  { key: "hours", Icon: AccessTimeOutlinedIcon, infoKey: "contact.hoursText" },
];

export const FAQ = ["pay", "orders", "return", "cart"];
