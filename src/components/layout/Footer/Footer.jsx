import { Link } from "react-router-dom";
import { useT } from "@/i18n";
import { navLinks } from "../navLinks";
import styles from "./Footer.module.css";

const Footer = () => {
  const t = useT();

  return (
    <footer className={styles.footer}>
      <h3 className={styles.name}>FastExpress</h3>
      <p className={styles.copyright}>
        © {new Date().getFullYear()} FastExpress. {t("footer.rights")}
      </p>

      <ul className={styles.nav}>
        {navLinks.map((item) => (
          <li key={item.to}>
            <Link to={item.to} className={styles.link}>
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
