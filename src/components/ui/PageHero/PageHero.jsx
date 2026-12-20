import styles from "./PageHero.module.css";

// Dark banner at the top of an information page (About, Contact)
const PageHero = ({ label, title, accent, subtitle, children }) => (
  <section className={styles.hero}>
    <div className={styles.inner}>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.title}>
        {title} {accent && <em>{accent}</em>}
      </h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {children}
    </div>
  </section>
);

export default PageHero;
