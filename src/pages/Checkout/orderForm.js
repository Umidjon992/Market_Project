// Pure helpers for the checkout form and the order built from it:
// no React here. An error is a key of the dictionaries (src/i18n).

// Ways to pay; their names are in the dictionaries: "payment.<value>"
export const PAYMENTS = ["cash", "card"];

const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/;

// The form as it opens; the name is taken from the logged-in user
export const getInitialForm = (user) => ({
  name: user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : "",
  phone: "",
  city: "",
  address: "",
  comment: "",
  payment: PAYMENTS[0],
});

// Returns { field: "errors.key" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "errors.name";
  if (!PHONE_PATTERN.test(form.phone.trim())) errors.phone = "errors.phone";
  if (form.city.trim().length < 2) errors.city = "errors.city";
  if (form.address.trim().length < 5) errors.address = "errors.address";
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
  payment: form.payment,
});

// Orders saved by an older version of the site hold the English name of
// the payment instead of its value; those are shown as they are
export const paymentKey = (payment) =>
  PAYMENTS.includes(payment) ? `payment.${payment}` : null;
