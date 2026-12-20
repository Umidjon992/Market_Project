import useScrollTrigger from "@mui/material/useScrollTrigger";
import Slide from "@mui/material/Slide";
import { useT } from "@/i18n";
import styles from "./ScrollTopButton.module.css";

function HideOnScroll(props) {
  const trigger = useScrollTrigger({
    threshold: 300,
  });

  return (
    <Slide direction="up" in={trigger}>
      {props.children}
    </Slide>
  );
}

// Round button in the corner that appears after scrolling down
const ScrollTopButton = () => {
  const t = useT();
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <HideOnScroll>
      <button
        className={styles.button}
        onClick={scrollTop}
        aria-label={t("common.backToTop")}
      >
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m5 15 7-7 7 7"
          />
        </svg>
      </button>
    </HideOnScroll>
  );
};

export default ScrollTopButton;
