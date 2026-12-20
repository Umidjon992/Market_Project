import { useEffect, useRef, useState } from "react";
import { Chip, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useT } from "@/i18n";
import styles from "./CategoryRow.module.css";

// Category pills in one row. The row scrolls sideways without a scrollbar;
// arrows appear on the side that still has hidden categories.
const CategoryRow = ({ categories, active, onSelect }) => {
  const t = useT();
  const rowRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      setCanLeft(row.scrollLeft > 4);
      setCanRight(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
    };
    update();

    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [categories.length]);

  // Keep the chosen category in view, e.g. after opening a link with a filter
  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector('[data-active="true"]');
    if (!row || !chip) return;
    const left = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(left, 0) });
  }, [active, categories.length]);

  const scrollBy = (direction) => {
    const row = rowRef.current;
    row.scrollBy({
      left: direction * row.clientWidth * 0.7,
      behavior: "smooth",
    });
  };

  return (
    <div className={styles.categoryRow}>
      {canLeft && (
        <IconButton
          size="small"
          className={`${styles.categoryArrow} ${styles.categoryArrowLeft}`}
          aria-label={t("catalog.prevCategories")}
          onClick={() => scrollBy(-1)}
        >
          <ChevronLeftIcon />
        </IconButton>
      )}

      <div
        ref={rowRef}
        className={`${styles.categories} ${canLeft ? styles.fadeLeft : ""} ${
          canRight ? styles.fadeRight : ""
        }`}
      >
        {categories.map((cat) => {
          const isActive = active === cat.value;
          return (
            <Chip
              key={cat.value}
              label={cat.label}
              data-active={isActive}
              onClick={() => onSelect(cat.value)}
              variant={isActive ? "filled" : "outlined"}
              color={isActive ? "primary" : "default"}
              sx={{ borderRadius: "999px", fontWeight: isActive ? 600 : 400 }}
            />
          );
        })}
      </div>

      {canRight && (
        <IconButton
          size="small"
          className={`${styles.categoryArrow} ${styles.categoryArrowRight}`}
          aria-label={t("catalog.nextCategories")}
          onClick={() => scrollBy(1)}
        >
          <ChevronRightIcon />
        </IconButton>
      )}
    </div>
  );
};

export default CategoryRow;
