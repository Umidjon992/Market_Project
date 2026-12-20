import { useState } from "react";
import styles from "./ProductPage.module.css";

// The big picture with small ones under it to switch between
const ProductGallery = ({ product }) => {
  const images = product.images || [];
  const [selected, setSelected] = useState(null);
  const current = selected || images[0] || product.thumbnail;

  return (
    <div>
      <img
        className={styles.detailsLeftImg}
        src={selected || product.thumbnail}
        alt={product.title}
      />

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show image ${i + 1}`}
              className={
                src === current
                  ? `${styles.thumb} ${styles.thumbActive}`
                  : styles.thumb
              }
              onClick={() => setSelected(src)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
