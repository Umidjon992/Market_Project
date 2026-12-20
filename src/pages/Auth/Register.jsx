import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, TextField } from "@mui/material";
import { ApiError } from "@/api/client";
import { register } from "@/api/auth";
import { loginUser } from "@/store/actions";
import { useForm } from "@/hooks/useForm";
import { EMPTY_ACCOUNT, validate } from "./accountForm";
import styles from "./Auth.module.css";

const Register = () => {
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm(EMPTY_ACCOUNT, validate);
  const [error, setError] = useState(""); // answer of the server
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.check()) return;

    const { firstName, lastName, email, username } = form.values;
    setLoading(true);
    try {
      const newUser = await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        username: username.trim(),
      });
      dispatch(loginUser(newUser));
      navigate("/");
    } catch (e) {
      setError(
        e instanceof ApiError
          ? e.message || "Registration failed"
          : "Network error. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Register</h1>
        <p className={styles.subtitle}>Create your FastExpress account</p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {error && <Alert severity="error">{error}</Alert>}

          <div className={styles.row}>
            <TextField
              required
              label="First Name"
              autoComplete="given-name"
              {...form.field("firstName")}
            />
            <TextField
              label="Last Name"
              autoComplete="family-name"
              {...form.field("lastName")}
            />
          </div>

          <TextField
            required
            label="Email Address"
            type="email"
            autoComplete="email"
            {...form.field("email")}
          />
          <TextField
            required
            label="Username"
            autoComplete="username"
            {...form.field("username")}
          />
          <TextField
            required
            label="Password"
            type="password"
            autoComplete="new-password"
            {...form.field("password")}
          />
          <TextField
            required
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            {...form.field("confirm")}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Register"}
          </Button>
        </form>

        <p className={styles.switch}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
