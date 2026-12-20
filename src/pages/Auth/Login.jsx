import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, TextField } from "@mui/material";
import { ApiError } from "@/api/client";
import { login } from "@/api/auth";
import { loginUser } from "@/store/actions";
import { useForm } from "@/hooks/useForm";
import styles from "./Auth.module.css";

const Login = () => {
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const form = useForm({ username: "", password: "" });
  const [error, setError] = useState(""); // answer of the server
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const loggedIn = await login({
        username: form.values.username.trim(),
        password: form.values.password,
      });
      dispatch(loginUser(loggedIn));
      navigate("/");
    } catch (e) {
      setError(
        e instanceof ApiError
          ? e.message || "Invalid username or password"
          : "Network error. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Login</h1>
        <p className={styles.subtitle}>Welcome back to FastExpress</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <Alert severity="error">{error}</Alert>}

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
            autoComplete="current-password"
            {...form.field("password")}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </Button>

          <p className={styles.hint}>
            Demo account: <b>emilys</b> / <b>emilyspass</b>
          </p>
        </form>

        <p className={styles.switch}>
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
