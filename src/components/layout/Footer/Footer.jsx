import { Link } from "react-router-dom";
import { navLinks } from "../navLinks";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <h3 className={styles.name}>FastExpress</h3>
    <p className={styles.copyright}>
      © {new Date().getFullYear()} FastExpress. All rights reserved.
    </p>

    <ul className={styles.nav}>
      {navLinks.map((item) => (
        <li key={item.to}>
          <Link to={item.to} className={styles.link}>
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  </footer>
);

export default Footer;
