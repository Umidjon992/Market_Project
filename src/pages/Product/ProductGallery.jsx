import { useState } from "react";
import { useT } from "@/i18n";
import styles from "./ProductPage.module.css";

// The big picture with small ones under it to switch between
const ProductGallery = ({ product }) => {
  const t = useT();
  const images = product.images || [];
  const [selected, setSelected] = useState(null);
  const current = selected || images[0] || product.thumbnail;

  return (
    <div>
      <img
        className={styles.detailsLeftImg}
        src={selected || product.thumbnail}
        alt={product.title}
        width="500"
        height="500"
      />

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={t("product.showImage", { number: i + 1 })}
              className={
                src === current
                  ? `${styles.thumb} ${styles.thumbActive}`
                  : styles.thumb
              }
              onClick={() => setSelected(src)}
            >
              <img src={src} alt="" width="60" height="60" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
