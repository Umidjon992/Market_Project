import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, TextField } from "@mui/material";
import { ApiError } from "@/api/client";
import { register } from "@/api/auth";
import { loginUser } from "@/store/actions";
import { useForm } from "@/hooks/useForm";
import { useT } from "@/i18n";
import { EMPTY_ACCOUNT, validate } from "./accountForm";
import { getNextPage, withNext } from "./nextPage";
import styles from "./Auth.module.css";

const USERNAME_TAKEN = 409;

const Register = () => {
  const t = useT();
  const user = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const next = getNextPage(params);

  const form = useForm(EMPTY_ACCOUNT, validate);
  const [error, setError] = useState(""); // answer of the server
  const [loading, setLoading] = useState(false);

  // Also runs right after a successful registration
  if (user) return <Navigate to={next} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.check()) return;

    const { firstName, lastName, email, username, password } = form.values;
    setLoading(true);
    try {
      const newUser = await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        username: username.trim(),
        password,
      });
      dispatch(loginUser(newUser));
    } catch (e) {
      if (!(e instanceof ApiError)) setError("auth.network");
      else if (e.status === USERNAME_TAKEN) setError("auth.usernameTaken");
      else setError("auth.registerFailed");
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>{t("auth.registerTitle")}</h1>
        <p className={styles.subtitle}>{t("auth.registerSubtitle")}</p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {error && <Alert severity="error">{t(error)}</Alert>}

          <div className={styles.row}>
            <TextField
              required
              label={t("auth.firstName")}
              autoComplete="given-name"
              {...form.field("firstName")}
            />
            <TextField
              label={t("auth.lastName")}
              autoComplete="family-name"
              {...form.field("lastName")}
            />
          </div>

          <TextField
            required
            label={t("auth.email")}
            type="email"
            autoComplete="email"
            {...form.field("email")}
          />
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
            autoComplete="new-password"
            {...form.field("password")}
          />
          <TextField
            required
            label={t("auth.confirm")}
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
            {loading ? t("auth.creating") : t("auth.registerButton")}
          </Button>

          <p className={styles.hint}>{t("auth.localNote")}</p>
        </form>

        <p className={styles.switch}>
          {t("auth.haveAccount")}{" "}
          <Link to={withNext("/login", next)}>{t("auth.loginLink")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
