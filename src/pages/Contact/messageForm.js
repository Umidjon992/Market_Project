// Rules of the "Send us a message" form: no React here.
// An error is a key of the dictionaries (src/i18n).

export const EMPTY_MESSAGE = { name: "", email: "", subject: "", message: "" };
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 1000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns { field: "errors.key" } for every field that is filled in wrong
export const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "errors.name";
  if (!form.email.trim()) errors.email = "errors.emailEmpty";
  else if (!EMAIL_PATTERN.test(form.email.trim()))
    errors.email = "errors.email";
  if (!form.subject.trim()) errors.subject = "errors.subject";
  if (form.message.trim().length < MESSAGE_MIN) {
    errors.message = "errors.messageShort";
  }
  return errors;
};
