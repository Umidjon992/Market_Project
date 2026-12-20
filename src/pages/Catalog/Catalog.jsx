import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Button, InputAdornment, MenuItem, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import useProducts from "@/hooks/useProducts";
import { KEYS, session } from "@/lib/storage";
import { PageContainer } from "@/components/ui";
import {
  ProductCard,
  ProductCardSkeleton,
  ProductGrid,
} from "@/components/products";
import CategoryRow from "./CategoryRow";
import {
  ALL_CATEGORIES,
  SORTS,
  filterProducts,
  getCategories,
  isSort,
  sortProducts,
} from "./catalogFilters";
import styles from "./Catalog.module.css";

const PAGE_SIZE = 20;
const SKELETON_COUNT = 10;

// The catalogue: search, categories, sorting and a "Show more" button
const Catalog = () => {
  const { data, loading } = useProducts();

  // Search, category and sorting live in the address bar, so they survive
  // a reload and coming back from a product page
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || ALL_CATEGORIES;
  const sort = isSort(params.get("sort")) ? params.get("sort") : "default";

  // How many products are shown. Remembered per history entry, so Back
  // returns to the same list.
  const { key } = useLocation();
  const [visible, setVisible] = useState(() =>
    session.get(KEYS.catalogVisible(key), PAGE_SIZE),
  );

  useEffect(() => {
    session.set(KEYS.catalogVisible(key), visible);
  }, [key, visible]);

  const updateParam = (name, value, emptyValue) => {
    const next = new URLSearchParams(params);
    if (!value || value === emptyValue) next.delete(name);
    else next.set(name, value);
    setParams(next, { replace: true });
    setVisible(PAGE_SIZE);
  };

  const products = sortProducts(
    filterProducts(data, { category, query }),
    sort,
  );
  const left = products.length - visible;

  return (
    <PageContainer>
      <h1>Latest Products</h1>

      <div className={styles.filters}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search products..."
          value={query}
          onChange={(e) => updateParam("q", e.target.value, "")}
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
        <TextField
          select
          size="small"
          label="Sort by"
          className={styles.sort}
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value, "default")}
        >
          {SORTS.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </TextField>
      </div>

      <CategoryRow
        categories={getCategories(data)}
        active={category}
        onSelect={(value) => updateParam("category", value, ALL_CATEGORIES)}
      />

      {!loading && products.length === 0 ? (
        <p className={styles.empty}>Product not found</p>
      ) : (
        <ProductGrid>
          {loading
            ? Array.from({ length: SKELETON_COUNT }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products
                .slice(0, visible)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
        </ProductGrid>
      )}

      {!loading && left > 0 && (
        <div className={styles.more}>
          <Button
            variant="outlined"
            onClick={() => setVisible(visible + PAGE_SIZE)}
          >
            Show more ({left} left)
          </Button>
        </div>
      )}
    </PageContainer>
  );
};

export default Catalog;
