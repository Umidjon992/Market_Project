import "./Home.css";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import useProducts from "../../hooks/useProducts";
import ProductCard from "../Product/ProductCard";
import productStyles from "../Product/Product.module.css";

const FEATURED_CATEGORIES = [
  { label: "Smartphones", value: "smartphones" },
  { label: "Laptops", value: "laptops" },
  { label: "Beauty", value: "beauty" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Groceries", value: "groceries" },
  { label: "Furniture", value: "furniture" },
  { label: "Watches", value: "mens-watches" },
  { label: "Sunglasses", value: "sunglasses" },
];

const TOP_RATED_COUNT = 8;

const Home = () => {
  const { data, loading, error } = useProducts();

  // A category tile uses the picture of its first product
  const categories = FEATURED_CATEGORIES.map((cat) => ({
    ...cat,
    product: data.find((x) => x.category === cat.value),
  })).filter((cat) => cat.product);

  const topRated = [...data]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, TOP_RATED_COUNT);

  return (
    <div>
      <section className="home-section">
        <div className="info">
          <h1>Welcome to FastExpress</h1>
          <p>Everything you need, delivered fast</p>

          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: "5px" }}
          >
            Get Started
          </Button>
        </div>
      </section>

      <div className="home-content">
        {error ? (
          <p className="home-error">
            Could not load products. Check your connection and reload the page.
          </p>
        ) : (
          <>
            <section className="home-block">
              <h2>Shop by category</h2>
              <div className="category-grid">
                {loading
                  ? Array(FEATURED_CATEGORIES.length)
                      .fill()
                      .map((_, i) => <Skeleton key={i} height={150} />)
                  : categories.map((cat) => (
                      <Link
                        key={cat.value}
                        to={`/product?category=${cat.value}`}
                        className="category-tile"
                      >
                        <img
                          src={cat.product.thumbnail}
                          alt=""
                          loading="lazy"
                        />
                        <span>{cat.label}</span>
                      </Link>
                    ))}
              </div>
            </section>

            <section className="home-block">
              <div className="home-block-head">
                <h2>Top rated</h2>
                <Button component={Link} to="/product?sort=rating">
                  See all
                </Button>
              </div>
              <div className={productStyles.products}>
                {loading
                  ? Array(4)
                      .fill()
                      .map((_, i) => <Skeleton key={i} height={300} />)
                  : topRated.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
              </div>
            </section>

            <div className="home-cta">
              <Button
                component={Link}
                to="/product"
                variant="contained"
                size="large"
              >
                Browse all products
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
