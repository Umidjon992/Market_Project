import { Link } from "react-router-dom";
import { useT } from "@/i18n";
import styles from "./NotFound.module.css";

const NotFound = () => {
  const t = useT();

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>{t("notFound.text")}</p>
      <Link className={styles.button} to="/">
        {t("notFound.home")}
      </Link>
    </div>
  );
};

export default NotFound;
