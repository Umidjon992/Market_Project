import { Button, TextField, InputAdornment, Chip, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
import styles from "./Product.module.css";

const CATEGORIES = [
  { label: "All", value: "All" },
  { label: "Smartphones", value: "smartphones" },
  { label: "Laptops", value: "laptops" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Skincare", value: "skin-care" },
  { label: "Groceries", value: "groceries" },
  { label: "Home Decoration", value: "home-decoration" },
];

const PAGE_SIZE = 20;

const ProductList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    const getProducts = async () => {
      try {
        // limit=0 returns the whole catalogue, so every category has products
        const res = await fetch(
          "https://dummyjson.com/products?limit=0&select=id,title,price,thumbnail,category"
        );
        const json = await res.json();
        setData(json.products || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const filter = data.filter(
    (x) =>
      (activeCategory === "All" || x.category === activeCategory) &&
      (!query || x.title.toLowerCase().includes(query))
  );

  const handleCategory = (value) => {
    setActiveCategory(value);
    setVisible(PAGE_SIZE);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setVisible(PAGE_SIZE);
  };

  return (
    <div className={styles.container}>
      <h1>Latest Products</h1>

      {/* MUI Search */}
      <TextField
        fullWidth
        size="small"
        variant="outlined"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
        sx={{ mb: 2 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      {/* Pill-style kategoriyalar */}
      <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat.value}
            label={cat.label}
            onClick={() => handleCategory(cat.value)}
            variant={activeCategory === cat.value ? "filled" : "outlined"}
            color={activeCategory === cat.value ? "primary" : "default"}
            sx={{
              borderRadius: "999px",
              fontWeight: activeCategory === cat.value ? 600 : 400,
            }}
          />
        ))}
      </Stack>

      <div className={styles.products}>
        {loading ? (
          Array(10)
            .fill()
            .map((_, i) => (
              <div key={i} className={styles.productCard}>
                <Skeleton height={180} />
                <Skeleton height={20} style={{ marginTop: 10 }} />
                <Skeleton height={20} width={80} />
                <Skeleton height={36} width={100} style={{ marginTop: 10 }} />
              </div>
            ))
        ) : filter.length === 0 ? (
          <p className={styles.notFound}>Product not found</p>
        ) : (
          filter.slice(0, visible).map((product) => (
            <div key={product.id} className={styles.productCard}>
              <img
                className={styles.productCardImg}
                src={product.thumbnail}
                alt={product.title}
                loading="lazy"
              />

              <h3>
                {product.title.length > 40
                  ? `${product.title.slice(0, 40)}...`
                  : product.title}
              </h3>

              <p>${product.price}</p>

              <Link
                to={`/product/${product.id}`}
                style={{ textDecoration: "none" }}
              >
                <Button variant="contained" size="small" fullWidth>
                  Buy now
                </Button>
              </Link>
            </div>
          ))
        )}
      </div>

      {!loading && filter.length > visible && (
        <Stack alignItems="center" sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            onClick={() => setVisible(visible + PAGE_SIZE)}
          >
            Show more ({filter.length - visible} left)
          </Button>
        </Stack>
      )}
    </div>
  );
};

export default ProductList;