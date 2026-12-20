import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { PageHero } from "@/components/ui";
import { CONTACTS, FAQ } from "./contactContent";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

// Contact page: contact details, a message form and frequent questions
const Contact = () => (
  <div className={styles.page}>
    <PageHero
      label="Contact"
      title="Get in"
      accent="touch"
      subtitle="A question about an order, delivery or a product? Write to us and we will help."
    />

    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.info}>
          <h2 className={styles.heading}>Contact details</h2>
          {CONTACTS.map((item) => (
            <div key={item.name} className={styles.infoCard}>
              <span className={styles.infoIcon}>
                <item.Icon />
              </span>
              <div>
                <h3>{item.name}</h3>
                {item.href ? (
                  <a href={item.href}>{item.info}</a>
                ) : (
                  <p>{item.info}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <ContactForm />
      </div>

      <section className={styles.faq}>
        <h2 className={styles.heading}>Frequent questions</h2>
        {FAQ.map((item) => (
          <Accordion
            key={item.question}
            disableGutters
            elevation={0}
            className={styles.faqItem}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <span className={styles.question}>{item.question}</span>
            </AccordionSummary>
            <AccordionDetails className={styles.answer}>
              {item.answer}
            </AccordionDetails>
          </Accordion>
        ))}
      </section>
    </div>
  </div>
);

export default Contact;
