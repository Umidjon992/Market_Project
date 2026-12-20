import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { PageHero } from "@/components/ui";
import { useT } from "@/i18n";
import { CONTACTS, FAQ } from "./contactContent";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

// Contact page: contact details, a message form and frequent questions
const Contact = () => {
  const t = useT();

  return (
    <div className={styles.page}>
      <PageHero
        label={t("nav.contact")}
        title={t("contact.title")}
        accent={t("contact.titleAccent")}
        subtitle={t("contact.subtitle")}
      />

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2 className={styles.heading}>{t("contact.details")}</h2>
            {CONTACTS.map((item) => {
              const info = item.infoKey ? t(item.infoKey) : item.info;
              return (
                <div key={item.key} className={styles.infoCard}>
                  <span className={styles.infoIcon}>
                    <item.Icon />
                  </span>
                  <div>
                    <h3>{t(`contact.${item.key}`)}</h3>
                    {item.href ? <a href={item.href}>{info}</a> : <p>{info}</p>}
                  </div>
                </div>
              );
            })}
          </div>

          <ContactForm />
        </div>

        <section className={styles.faq}>
          <h2 className={styles.heading}>{t("contact.faqTitle")}</h2>
          {FAQ.map((key) => (
            <Accordion
              key={key}
              disableGutters
              elevation={0}
              className={styles.faqItem}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <span className={styles.question}>
                  {t(`contact.faq.${key}.q`)}
                </span>
              </AccordionSummary>
              <AccordionDetails className={styles.answer}>
                {t(`contact.faq.${key}.a`)}
              </AccordionDetails>
            </Accordion>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Contact;
