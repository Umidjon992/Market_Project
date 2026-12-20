import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { PageHero } from "@/components/ui";
import useProducts from "@/hooks/useProducts";
import { useT } from "@/i18n";
import styles from "./About.module.css";

// The texts are in the dictionaries: "about.feature.<key>.title" / ".text"
const FEATURES = [
  { key: "delivery", Icon: LocalShippingOutlinedIcon },
  { key: "prices", Icon: SellOutlinedIcon },
  { key: "returns", Icon: ReplayOutlinedIcon },
  { key: "support", Icon: SupportAgentOutlinedIcon },
];

// "about.step.<key>.title" / ".text"
const STEPS = ["find", "cart", "deliver"];

const About = () => {
  const t = useT();
  const { data } = useProducts();

  // Real numbers from the catalogue; a dash while it loads
  const productCount = data.length || "—";
  const categoryCount = new Set(data.map((x) => x.category)).size || "—";

  const stats = [
    { value: productCount, label: t("about.stat.products") },
    { value: categoryCount, label: t("about.stat.categories") },
    { value: "2024", label: t("about.stat.founded") },
    { value: "24/7", label: t("about.stat.online") },
  ];

  return (
    <div className={styles.page}>
      <PageHero
        label={t("about.label")}
        title={t("about.title")}
        accent="FastExpress"
        subtitle={t("about.subtitle")}
      />

      <div className={styles.container}>
        {/* Numbers */}
        <div className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Who we are */}
        <section className={styles.story}>
          <div>
            <h2 className={styles.heading}>{t("about.who")}</h2>
            <p>{t("about.who1")}</p>
            <p>{t("about.who2")}</p>
            <div className={styles.actions}>
              <Button component={Link} to="/product" variant="contained">
                {t("common.browse")}
              </Button>
              <Button component={Link} to="/contact" variant="outlined">
                {t("about.contactUs")}
              </Button>
            </div>
          </div>

          <img
            className={styles.storyImage}
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=70"
            alt=""
            width="900"
            height="600"
            loading="lazy"
            decoding="async"
          />
        </section>

        {/* Why us */}
        <section className={styles.section}>
          <h2 className={styles.heading}>{t("about.why")}</h2>
          <div className={styles.features}>
            {FEATURES.map((feature) => (
              <div key={feature.key} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <feature.Icon />
                </span>
                <h3>{t(`about.feature.${feature.key}.title`)}</h3>
                <p>{t(`about.feature.${feature.key}.text`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className={styles.section}>
          <h2 className={styles.heading}>{t("about.how")}</h2>
          <ol className={styles.steps}>
            {STEPS.map((key, index) => (
              <li key={key} className={styles.step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <div>
                  <h3>{t(`about.step.${key}.title`)}</h3>
                  <p>{t(`about.step.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Call to action */}
        <section className={styles.cta}>
          <div>
            <h2>{t("about.ctaTitle")}</h2>
            <p>{t("about.ctaText")}</p>
          </div>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            size="large"
            className={styles.ctaButton}
          >
            {t("about.ctaButton")}
          </Button>
        </section>
      </div>
    </div>
  );
};

export default About;
