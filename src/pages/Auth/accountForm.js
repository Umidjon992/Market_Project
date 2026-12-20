// Rules of the registration form: no React here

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

// Returns { field: "message" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "Enter your first name";
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email";
  }
  if (form.username.trim().length < USERNAME_MIN) {
    errors.username = `At least ${USERNAME_MIN} characters`;
  }
  if (form.password.length < PASSWORD_MIN) {
    errors.password = `At least ${PASSWORD_MIN} characters`;
  }
  if (form.confirm !== form.password) {
    errors.confirm = "Passwords do not match";
  }
  return errors;
};
