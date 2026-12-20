// Rules of the registration form: no React here.
// An error is a key of the dictionaries (src/i18n).

export const EMPTY_ACCOUNT = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  confirm: "",
};

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const USERNAME_MIN = 3;
const PASSWORD_MIN = 6;

// Returns { field: "errors.key" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "errors.firstName";
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "errors.email";
  if (form.username.trim().length < USERNAME_MIN) {
    errors.username = "errors.usernameShort";
  }
  if (form.password.length < PASSWORD_MIN) {
    errors.password = "errors.passwordShort";
  }
  if (form.confirm !== form.password) errors.confirm = "errors.confirm";
  return errors;
};
