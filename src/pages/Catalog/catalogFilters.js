// Pure helpers for the catalogue: no React here, easy to test
import { categoryLabel } from "@/lib/product";

export { categoryLabel };

export const ALL_CATEGORIES = "All";

// The names of the sort orders are in the dictionaries: "sort.<value>"
export const SORTS = [
  "default",
  "price-asc",
  "price-desc",
  "rating",
  "discount",
];

export const isSort = (value) => SORTS.includes(value);

// "Rating from": 0 means any rating
export const RATINGS = [0, 3, 4, 4.5];

// Text from the address bar -> a number, or null when it is not one
export const toNumber = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
};

// "All" first, then every category found in the products, by name
export const getCategories = (products) => [
  { label: ALL_CATEGORIES, value: ALL_CATEGORIES },
  ...[...new Set(products.map((product) => product.category))]
    .sort()
    .map((value) => ({ label: categoryLabel(value), value })),
];

// Brands of the chosen category, by name
export const getBrands = (products, category = ALL_CATEGORIES) =>
  [
    ...new Set(
      products
        .filter(
          (product) =>
            category === ALL_CATEGORIES || product.category === category,
        )
        .map((product) => product.brand)
        .filter(Boolean),
    ),
  ].sort();

// The search looks in the name and in the brand
export const filterProducts = (
  products,
  {
    category = ALL_CATEGORIES,
    query = "",
    minPrice = null,
    maxPrice = null,
    minRating = 0,
    inStock = false,
    brand = "",
  },
) => {
  const text = query.trim().toLowerCase();

  return products.filter(
    (product) =>
      (category === ALL_CATEGORIES || product.category === category) &&
      (product.title.toLowerCase().includes(text) ||
        (product.brand || "").toLowerCase().includes(text)) &&
      (minPrice === null || product.price >= minPrice) &&
      (maxPrice === null || product.price <= maxPrice) &&
      (!minRating || product.rating >= minRating) &&
      (!inStock || product.stock > 0) &&
      (!brand || product.brand === brand),
  );
};

export const sortProducts = (products, sort) => {
  const sorted = [...products];
  if (sort === "price-asc") return sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") return sorted.sort((a, b) => b.rating - a.rating);
  if (sort === "discount") {
    return sorted.sort(
      (a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0),
    );
  }
  return products;
};
