import { useState } from "react";

const noErrors = () => ({});

// State of a form with text fields: the values, the error under each field
// and the props every MUI TextField needs.
//
//   const form = useForm({ name: "" }, validate);
//   <TextField label="Name" {...form.field("name")} />
//   if (form.check()) { ...send form.values... }
//
// `validate(values)` returns { fieldName: "message" } for the wrong fields.
export const useForm = (initialValues, validate = noErrors) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
    // The error under a field goes away as soon as the user edits it
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  // Props for <TextField>
  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: Boolean(errors[name]),
    helperText: errors[name],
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

  return { values, errors, field, handleChange, check, reset };
};
