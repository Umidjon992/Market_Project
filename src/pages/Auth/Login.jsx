import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, TextField } from "@mui/material";
import { ApiError } from "@/api/client";
import { login } from "@/api/auth";
import { loginUser } from "@/store/actions";
import { useForm } from "@/hooks/useForm";
import { useT } from "@/i18n";
import { getNextPage, withNext } from "./nextPage";
import styles from "./Auth.module.css";

const Login = () => {
  const t = useT();
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const next = getNextPage(params);

  const form = useForm({ username: "", password: "" });
  const [error, setError] = useState(""); // answer of the server
  const [loading, setLoading] = useState(false);

  // Also runs right after a successful login
  if (user) return <Navigate to={next} replace />;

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
    } catch (e) {
      setError(e instanceof ApiError ? "auth.invalid" : "auth.network");
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>{t("auth.loginTitle")}</h1>
        <p className={styles.subtitle}>{t("auth.loginSubtitle")}</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          {next === "/checkout" && !error && (
            <Alert severity="info">{t("auth.loginToOrder")}</Alert>
          )}
          {error && <Alert severity="error">{t(error)}</Alert>}

          <TextField
            required
            label={t("auth.username")}
            autoComplete="username"
            {...form.field("username")}
          />
          <TextField
            required
            label={t("auth.password")}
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
            {loading ? t("auth.signingIn") : t("auth.loginButton")}
          </Button>

          <p className={styles.hint}>
            {t("auth.demo")} <b>emilys</b> / <b>emilyspass</b>
          </p>
        </form>

        <p className={styles.switch}>
          {t("auth.noAccount")}{" "}
          <Link to={withNext("/register", next)}>{t("auth.registerLink")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
