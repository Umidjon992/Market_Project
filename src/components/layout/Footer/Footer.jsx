import { Link } from "react-router-dom";
import { useT } from "@/i18n";
import { navLinks } from "../navLinks";
import styles from "./Footer.module.css";

const Footer = () => {
  const t = useT();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <Link to="/" className={styles.name}>
            FastExpress
          </Link>
          <p className={styles.tagline}>{t("home.subtitle")}</p>
        </div>

        <ul className={styles.nav}>
          {navLinks.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className={styles.link}>
                {t(item.key)}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} FastExpress. {t("footer.rights")}
      </p>
    </footer>
  );
};

export default Footer;
