import { Button } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import useProducts from "@/hooks/useProducts";
import { useCategoryLabel, useT } from "@/i18n";
import {
  ProductCard,
  ProductGrid,
  RecentlyViewed,
} from "@/components/products";
import styles from "./Home.module.css";

const FEATURED_CATEGORIES = [
  "smartphones",
  "laptops",
  "beauty",
  "fragrances",
  "groceries",
  "furniture",
  "mens-watches",
  "sunglasses",
];

const TOP_RATED_COUNT = 8;

// The strip under the hero; the texts are shared with the About page
const BENEFITS = [
  { key: "delivery", Icon: LocalShippingOutlinedIcon },
  { key: "prices", Icon: SellOutlinedIcon },
  { key: "returns", Icon: ReplayOutlinedIcon },
  { key: "support", Icon: SupportAgentOutlinedIcon },
];

const Home = () => {
  const t = useT();
  const categoryName = useCategoryLabel();
  const { data, loading, error } = useProducts();

  // A category tile uses the picture of its first product
  const categories = FEATURED_CATEGORIES.map((value) => ({
    value,
    product: data.find((x) => x.category === value),
  })).filter((cat) => cat.product);

  const topRated = [...data]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, TOP_RATED_COUNT);

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroBox}>
          <h1>{t("home.title")}</h1>
          <p>{t("home.subtitle")}</p>

          <div className={styles.heroActions}>
            <Button
              component={Link}
              to="/product"
              variant="contained"
              size="large"
            >
              {t("home.start")}
            </Button>
            <Button
              component={Link}
              to="/product?sort=discount"
              variant="outlined"
              color="inherit"
              size="large"
            >
              {t("home.deals")}
            </Button>
          </div>
        </div>
      </section>

      <ul className={styles.benefits}>
        {BENEFITS.map((benefit) => (
          <li key={benefit.key}>
            <span className={styles.benefitIcon}>
              <benefit.Icon />
            </span>
            {t(`about.feature.${benefit.key}.title`)}
          </li>
        ))}
      </ul>

      <div className={styles.content}>
        {error ? (
          <p className={styles.error}>{t("home.error")}</p>
        ) : (
          <>
            <section className={styles.block}>
              <h2>{t("home.byCategory")}</h2>
              <div className={styles.categoryGrid}>
                {loading
                  ? Array(FEATURED_CATEGORIES.length)
                      .fill()
                      .map((_, i) => <Skeleton key={i} height={150} />)
                  : categories.map((cat) => (
                      <Link
                        key={cat.value}
                        to={`/product?category=${cat.value}`}
                        className={styles.categoryTile}
                      >
                        <img
                          src={cat.product.thumbnail}
                          alt=""
                          width="150"
                          height="96"
                          loading="lazy"
                          decoding="async"
                        />
                        <span>{categoryName(cat.value)}</span>
                      </Link>
                    ))}
              </div>
            </section>

            <section className={styles.block}>
              <div className={styles.blockHead}>
                <h2>{t("home.topRated")}</h2>
                <Button component={Link} to="/product?sort=rating">
                  {t("home.seeAll")}
                </Button>
              </div>
              <ProductGrid>
                {loading
                  ? Array(4)
                      .fill()
                      .map((_, i) => <Skeleton key={i} height={300} />)
                  : topRated.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
              </ProductGrid>
            </section>

            <RecentlyViewed />

            <div className={styles.cta}>
              <Button
                component={Link}
                to="/product"
                variant="contained"
                size="large"
              >
                {t("home.browseAll")}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
