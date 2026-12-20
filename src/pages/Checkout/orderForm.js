// Pure helpers for the checkout form and the order built from it:
// no React here

export const PAYMENTS = [
  { value: "cash", label: "Cash on delivery" },
  { value: "card", label: "Card on delivery" },
];

const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/;

// The form as it opens; the name is taken from the logged-in user
export const getInitialForm = (user) => ({
  name: user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : "",
  phone: "",
  city: "",
  address: "",
  comment: "",
  payment: PAYMENTS[0].value,
});

// Returns { field: "message" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Enter your name";
  if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number";
  }
  if (form.city.trim().length < 2) errors.city = "Enter your city";
  if (form.address.trim().length < 5) errors.address = "Enter your address";
  return errors;
};

// Demo store: there is no backend, so an order is only saved in the browser
export const buildOrder = ({ form, items, total, user, now = new Date() }) => ({
  number: `FE-${now.getTime().toString().slice(-6)}`,
  date: now.toISOString(),
  username: user ? user.username : null,
  items: items.map(({ id, title, price, qty, thumbnail }) => ({
    id,
    title,
    price,
    qty,
    thumbnail,
  })),
  total: total.toFixed(2),
  name: form.name.trim(),
  city: form.city.trim(),
  address: form.address.trim(),
  payment: PAYMENTS.find((payment) => payment.value === form.payment).label,
});
