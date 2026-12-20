import { Rating } from "@mui/material";
import styles from "./ProductPage.module.css";

const ProductReviews = ({ reviews }) => (
  <div className={styles.reviews}>
    <h3>Reviews</h3>
    {reviews.map((review, i) => (
      <div className={styles.review} key={i}>
        <div className={styles.reviewHead}>
          <b>{review.reviewerName}</b>
          <Rating value={review.rating} size="small" readOnly />
        </div>
        <p>{review.comment}</p>
      </div>
    ))}
  </div>
);

export default ProductReviews;
