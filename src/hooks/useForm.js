import { useState } from "react";
import { useT } from "@/i18n";

const noErrors = () => ({});

// State of a form with text fields: the values, the error under each field
// and the props every MUI TextField needs.
//
//   const form = useForm({ name: "" }, validate);
//   <TextField label="Name" {...form.field("name")} />
//   if (form.check()) { ...send form.values... }
//
// `validate(values)` returns { fieldName: "errors.someKey" } for the wrong
// fields; the key is looked up in the dictionaries (src/i18n).
export const useForm = (initialValues, validate = noErrors) => {
  const t = useT();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
    // The error under a field goes away as soon as the user edits it
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  // The error of a field in the current language, or undefined
  const errorText = (name) => (errors[name] ? t(errors[name]) : undefined);

  // Props for <TextField>
  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: Boolean(errors[name]),
    helperText: errorText(name),
    fullWidth: true,
  });

  // Shows the errors; true when there are none
  const check = () => {
    const found = validate(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, errorText, field, handleChange, check, reset };
};
