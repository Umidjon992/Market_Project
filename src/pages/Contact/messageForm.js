// Rules of the "Send us a message" form: no React here

export const EMPTY_MESSAGE = { name: "", email: "", subject: "", message: "" };
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 1000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns { field: "message" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "Enter your name";
  if (!form.email.trim()) {
    errors.email = "Enter your email";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "This email does not look right";
  }
  if (!form.subject.trim()) errors.subject = "Enter a subject";
  if (form.message.trim().length < MESSAGE_MIN) {
    errors.message = `Write at least ${MESSAGE_MIN} characters`;
  }
  return errors;
};
