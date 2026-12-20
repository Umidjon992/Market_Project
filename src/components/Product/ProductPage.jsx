import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import styles from "./Product.module.css";
import { Button, ButtonGroup, Snackbar, Alert, Rating } from "@mui/material";
import { useDispatch } from "react-redux";
import { addCart } from "../../redux/actions";
import FavoriteButton from "./FavoriteButton";
import ProductCard from "./ProductCard";

const Product = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [message, setMessage] = useState("");

  const [activeImage, setActiveImage] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);

  const images = product?.images || [];
  const reviews = product?.reviews || [];
  const maxQty = product?.stock > 0 ? product.stock : 1;

  const handleClose = () => setOpen(false);

  const addProduct = () => {
    dispatch(addCart(product, qty));
    setAlertType("success");
    setMessage(
      qty > 1
        ? `${qty} × "${product.title}" added to cart`
        : `"${product.title}" added to cart`
    );
    setOpen(true);
  };

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      setProduct(null);
      setActiveImage(null);
      setRelated([]);
      setQty(1);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error(`Product ${id}: HTTP ${res.status}`);
        const data = await res.json();
        setProduct(data);
        document.title = `${data.title} — FastExpress`;

        // Other products from the same category; the page works without them
        try {
          const relRes = await fetch(
            `https://dummyjson.com/products/category/${data.category}?limit=5&select=id,title,price,thumbnail,rating`
          );
          const relJson = await relRes.json();
          setRelated(
            (relJson.products || []).filter((x) => x.id !== data.id).slice(0, 4)
          );
        } catch (e) {
          console.log(e);
        }
      } catch (e) {
        console.log(e);
        setAlertType("error");
        setMessage("Failed to load product.");
        setOpen(true);
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  return (
    <div className={styles.container}>
      <Link
        to={product ? `/product?category=${product.category}` : "/product"}
        className={styles.linkProduct}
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
            d="m15 19-7-7 7-7"
          />
        </svg>
        Back to Product
      </Link>

      {loading ? (
        <div className={styles.productDetails}>
          <div>
            <Skeleton height={350} width={350} />
          </div>

          <div className={styles.detailsRight}>
            <Skeleton height={40} width="80%" style={{ marginBottom: 15 }} />
            <Skeleton height={30} width="30%" style={{ marginBottom: 10 }} />
            <Skeleton height={20} width="40%" style={{ marginBottom: 20 }} />
            <Skeleton height={15} count={6} style={{ marginBottom: 8 }} />
            <div style={{ display: "flex", gap: "15px", marginTop: "25px" }}>
              <Skeleton height={40} width={150} />
              <Skeleton height={40} width={150} />
            </div>
          </div>
        </div>
      ) : !product ? (
        <p className={styles.notFound}>
          Product not found. It may have been removed, or the connection
          failed.
        </p>
      ) : (
        <div className={styles.productDetails}>
          <div>
            <img
              className={styles.detailsLeftImg}
              src={activeImage || product.thumbnail}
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
                      src === (activeImage || images[0])
                        ? `${styles.thumb} ${styles.thumbActive}`
                        : styles.thumb
                    }
                    onClick={() => setActiveImage(src)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.detailsRight}>
            {product.brand && <p className={styles.brand}>{product.brand}</p>}
            <div className={styles.titleRow}>
              <h2>{product.title}</h2>
              <FavoriteButton product={product} />
            </div>

            {typeof product.rating === "number" && (
              <div className={styles.ratingRow}>
                <Rating value={product.rating} precision={0.1} readOnly />
                <span>
                  {product.rating.toFixed(1)} · {reviews.length} reviews
                </span>
              </div>
            )}

            <h3 className={styles.price}>${product.price}</h3>
            <p className={styles.category}>Category: {product.category}</p>
            {product.availabilityStatus && (
              <p
                className={
                  product.stock > 0 ? styles.inStock : styles.outOfStock
                }
              >
                {product.availabilityStatus}
                {product.stock > 0 && ` · ${product.stock} left`}
              </p>
            )}
            <p className={styles.description}>{product.description}</p>

            <ul className={styles.facts}>
              {[
                product.shippingInformation,
                product.warrantyInformation,
                product.returnPolicy,
              ]
                .filter(Boolean)
                .map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
            </ul>

            <div className={styles.qtyRow}>
              <span>Quantity</span>
              <ButtonGroup size="small">
                <Button
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() => setQty(qty - 1)}
                >
                  -
                </Button>
                <Button disableRipple sx={{ pointerEvents: "none" }}>
                  {qty}
                </Button>
                <Button
                  aria-label="Increase quantity"
                  disabled={qty >= maxQty}
                  onClick={() => setQty(qty + 1)}
                >
                  +
                </Button>
              </ButtonGroup>
            </div>

            <ButtonGroup variant="outlined" sx={{ mt: "14px" }}>
              <Button
                onClick={addProduct}
                className={styles.addCartBtn}
                disabled={product.stock === 0}
              >
                Add to Cart
              </Button>

              <Button
                component={Link}
                to="/cart"
                className={styles.addCartBtn}
              >
                Go to Cart
              </Button>
            </ButtonGroup>
          </div>
        </div>
      )}

      {!loading && product && reviews.length > 0 && (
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
      )}

      {!loading && product && related.length > 0 && (
        <div className={styles.related}>
          <h3>You may also like</h3>
          <div className={styles.products}>
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}

      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={alertType}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Product;