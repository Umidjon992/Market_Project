import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Button, InputAdornment, MenuItem, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import useProducts from "@/hooks/useProducts";
import { KEYS, session } from "@/lib/storage";
import { useCategoryLabel, useT } from "@/i18n";
import { PageContainer } from "@/components/ui";
import {
  ProductCard,
  ProductCardSkeleton,
  ProductGrid,
} from "@/components/products";
import CategoryRow from "./CategoryRow";
import FilterBar from "./FilterBar";
import {
  ALL_CATEGORIES,
  SORTS,
  filterProducts,
  getBrands,
  getCategories,
  isSort,
  sortProducts,
  toNumber,
} from "./catalogFilters";
import styles from "./Catalog.module.css";

const PAGE_SIZE = 20;
const SKELETON_COUNT = 10;

// Filters that the "Reset" button clears (the names used in the address)
const EXTRA_FILTERS = ["min", "max", "rating", "brand", "stock"];

// The catalogue: search, categories, filters, sorting and "Show more"
const Catalog = () => {
  const t = useT();
  const categoryName = useCategoryLabel();
  const { data, loading } = useProducts();

  // Every filter lives in the address bar, so it survives a reload and
  // coming back from a product page
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || ALL_CATEGORIES;
  const sort = isSort(params.get("sort")) ? params.get("sort") : "default";
  const extra = {
    min: params.get("min") || "",
    max: params.get("max") || "",
    rating: String(toNumber(params.get("rating")) || 0),
    brand: params.get("brand") || "",
    stock: params.get("stock") === "1",
  };

  // How many products are shown. Remembered per history entry, so Back
  // returns to the same list.
  const { key } = useLocation();
  const [visible, setVisible] = useState(() =>
    session.get(KEYS.catalogVisible(key), PAGE_SIZE),
  );

  useEffect(() => {
    session.set(KEYS.catalogVisible(key), visible);
  }, [key, visible]);

  const applyParams = (next) => {
    setParams(next, { replace: true });
    setVisible(PAGE_SIZE);
  };

  const updateParam = (name, value, emptyValue = "") => {
    const next = new URLSearchParams(params);
    if (!value || value === emptyValue) next.delete(name);
    else next.set(name, value);
    // A brand belongs to its category
    if (name === "category") next.delete("brand");
    applyParams(next);
  };

  const resetFilters = () => {
    const next = new URLSearchParams(params);
    EXTRA_FILTERS.forEach((name) => next.delete(name));
    applyParams(next);
  };

  const products = sortProducts(
    filterProducts(data, {
      category,
      query,
      minPrice: toNumber(extra.min),
      maxPrice: toNumber(extra.max),
      minRating: toNumber(extra.rating) || 0,
      inStock: extra.stock,
      brand: extra.brand,
    }),
    sort,
  );
  const left = products.length - visible;

  const categories = getCategories(data).map((item) => ({
    value: item.value,
    label:
      item.value === ALL_CATEGORIES
        ? t("catalog.all")
        : categoryName(item.value),
  }));

  return (
    <PageContainer>
      <h1>{t("catalog.title")}</h1>

      <div className={styles.filters}>
        <TextField
          fullWidth
          size="small"
          placeholder={t("catalog.search")}
          value={query}
          onChange={(e) => updateParam("q", e.target.value)}
          slotProps={{
            htmlInput: { "aria-label": t("catalog.search") },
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
          label={t("catalog.sortBy")}
          className={styles.sort}
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value, "default")}
        >
          {SORTS.map((value) => (
            <MenuItem key={value} value={value}>
              {t(`sort.${value}`)}
            </MenuItem>
          ))}
        </TextField>
      </div>

      <CategoryRow
        categories={categories}
        active={category}
        onSelect={(value) => updateParam("category", value, ALL_CATEGORIES)}
      />

      <FilterBar
        values={extra}
        brands={getBrands(data, category)}
        active={EXTRA_FILTERS.some((name) => params.has(name))}
        onChange={(name, value) =>
          updateParam(name, value, name === "rating" ? "0" : "")
        }
        onReset={resetFilters}
      />

      {!loading && (
        <p className={styles.count}>
          {t("catalog.found", { count: products.length })}
        </p>
      )}

      {!loading && products.length === 0 ? (
        <p className={styles.empty}>{t("catalog.empty")}</p>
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
            {t("catalog.showMore", { count: left })}
          </Button>
        </div>
      )}
    </PageContainer>
  );
};

export default Catalog;
