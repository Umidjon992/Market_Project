import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { PageHero } from "@/components/ui";
import useProducts from "@/hooks/useProducts";
import styles from "./About.module.css";

const FEATURES = [
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Fast delivery",
    text: "Orders are packed the same day and brought to your door by courier.",
  },
  {
    icon: <SellOutlinedIcon />,
    title: "Fair prices",
    text: "The price on the card is the price you pay. No hidden fees at checkout.",
  },
  {
    icon: <ReplayOutlinedIcon />,
    title: "Easy returns",
    text: "Every product page shows its return policy before you buy.",
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Friendly support",
    text: "A question about an order? Write to us and we will help.",
  },
];

const STEPS = [
  {
    title: "Find it",
    text: "Search the catalogue or pick a category, then sort by price or rating.",
  },
  {
    title: "Add to cart",
    text: "Choose the quantity. Your cart is saved, so you can come back later.",
  },
  {
    title: "Get it delivered",
    text: "Fill in the address and pay the courier by cash or card.",
  },
];

const About = () => {
  const { data } = useProducts();

  // Real numbers from the catalogue; a dash while it loads
  const productCount = data.length || "—";
  const categoryCount = new Set(data.map((x) => x.category)).size || "—";

  const stats = [
    { value: productCount, label: "Products" },
    { value: categoryCount, label: "Categories" },
    { value: "2024", label: "Founded" },
    { value: "24/7", label: "Online ordering" },
  ];

  return (
    <div className={styles.page}>
      <PageHero
        label="About us"
        title="Welcome to"
        accent="FastExpress"
        subtitle="An online store with one simple idea: shopping should be quick and clear."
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
            <h2 className={styles.heading}>Who we are</h2>
            <p>
              FastExpress brings beauty, electronics, groceries and home goods
              together in one catalogue. You can find what you need with search
              and category filters, compare products by rating and reviews, and
              keep everything in a cart that waits for you.
            </p>
            <p>
              We keep the store simple on purpose: clear prices, honest stock
              information and a checkout that takes a minute.
            </p>
            <div className={styles.actions}>
              <Button component={Link} to="/product" variant="contained">
                Browse products
              </Button>
              <Button component={Link} to="/contact" variant="outlined">
                Contact us
              </Button>
            </div>
          </div>

          <img
            className={styles.storyImage}
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=70"
            alt=""
            loading="lazy"
          />
        </section>

        {/* Why us */}
        <section className={styles.section}>
          <h2 className={styles.heading}>Why FastExpress</h2>
          <div className={styles.features}>
            {FEATURES.map((feature) => (
              <div key={feature.title} className={styles.feature}>
                <span className={styles.featureIcon}>{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className={styles.section}>
          <h2 className={styles.heading}>How it works</h2>
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Call to action */}
        <section className={styles.cta}>
          <div>
            <h2>Ready to start shopping?</h2>
            <p>The whole catalogue is one click away.</p>
          </div>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            size="large"
            className={styles.ctaButton}
          >
            Open the catalogue
          </Button>
        </section>
      </div>
    </div>
  );
};

export default About;
