import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Alert, Snackbar } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { viewProduct } from "@/store/actions";
import { setDescription } from "@/lib/meta";
import { useT } from "@/i18n";
import { PageContainer } from "@/components/ui";
import {
  ProductCard,
  ProductGrid,
  RecentlyViewed,
} from "@/components/products";
import useProduct from "./useProduct";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductReviews from "./ProductReviews";
import ProductPageSkeleton from "./ProductPageSkeleton";
import styles from "./ProductPage.module.css";

const TOAST_MS = 2000;

// One product: pictures, details, reviews and similar products
const ProductPage = () => {
  const t = useT();
  const dispatch = useDispatch();
  const { id } = useParams();
  const { product, related, loading } = useProduct(id);
  const [toast, setToast] = useState("");

  // The tab title and the page description come from the product;
  // the product also goes to "Recently viewed"
  useEffect(() => {
    if (!product) return;
    document.title = `${product.title} — FastExpress`;
    setDescription(product.description);
    dispatch(viewProduct(product));
  }, [product, dispatch]);

  const reviews = product?.reviews || [];

  const handleAdded = (qty) => {
    setToast(
      qty > 1
        ? t("product.addedMany", { count: qty, title: product.title })
        : t("product.added", { title: product.title }),
    );
  };

  return (
    <PageContainer>
      <Link
        to={product ? `/product?category=${product.category}` : "/product"}
        className={styles.linkProduct}
      >
        <ChevronLeftIcon />
        {t("product.back")}
      </Link>

      {loading ? (
        <ProductPageSkeleton />
      ) : !product ? (
        <p className={styles.notFound}>{t("product.notFound")}</p>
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
              <h3>{t("product.related")}</h3>
              <ProductGrid>
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </ProductGrid>
            </div>
          )}

          <RecentlyViewed excludeId={product.id} />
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
