import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Snackbar } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { PageContainer } from "@/components/ui";
import { ProductCard, ProductGrid } from "@/components/products";
import useProduct from "./useProduct";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductReviews from "./ProductReviews";
import ProductPageSkeleton from "./ProductPageSkeleton";
import styles from "./ProductPage.module.css";

const TOAST_MS = 2000;

// One product: pictures, details, reviews and similar products
const ProductPage = () => {
  const { id } = useParams();
  const { product, related, loading } = useProduct(id);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (product) document.title = `${product.title} — FastExpress`;
  }, [product]);

  const reviews = product?.reviews || [];

  const handleAdded = (qty) => {
    setToast(
      qty > 1
        ? `${qty} × "${product.title}" added to cart`
        : `"${product.title}" added to cart`,
    );
  };

  return (
    <PageContainer>
      <Link
        to={product ? `/product?category=${product.category}` : "/product"}
        className={styles.linkProduct}
      >
        <ChevronLeftIcon />
        Back to Product
      </Link>

      {loading ? (
        <ProductPageSkeleton />
      ) : !product ? (
        <p className={styles.notFound}>
          Product not found. It may have been removed, or the connection failed.
        </p>
      ) : (
        <>
          {/* The key resets the gallery and the quantity for a new product */}
          <div className={styles.productDetails} key={product.id}>
            <ProductGallery product={product} />
            <ProductInfo product={product} onAdded={handleAdded} />
          </div>

          {reviews.length > 0 && <ProductReviews reviews={reviews} />}

          {related.length > 0 && (
            <div className={styles.related}>
              <h3>You may also like</h3>
              <ProductGrid>
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </ProductGrid>
            </div>
          )}
        </>
      )}

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={TOAST_MS}
        onClose={() => setToast("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast("")}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default ProductPage;
