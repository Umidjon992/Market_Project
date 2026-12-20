// Pure helpers for the catalogue: no React here, easy to test

export const ALL_CATEGORIES = "All";

export const SORTS = [
  { label: "Default order", value: "default" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "Top rated", value: "rating" },
];

export const isSort = (value) => SORTS.some((sort) => sort.value === value);

// "home-decoration" -> "Home Decoration"
export const categoryLabel = (value) =>
  value
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

// "All" first, then every category found in the products, by name
export const getCategories = (products) => [
  { label: ALL_CATEGORIES, value: ALL_CATEGORIES },
  ...[...new Set(products.map((product) => product.category))]
    .sort()
    .map((value) => ({ label: categoryLabel(value), value })),
];

export const filterProducts = (products, { category, query }) => {
  const text = query.trim().toLowerCase();
  return products.filter(
    (product) =>
      (category === ALL_CATEGORIES || product.category === category) &&
      product.title.toLowerCase().includes(text),
  );
};

export const sortProducts = (products, sort) => {
  const sorted = [...products];
  if (sort === "price-asc") return sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") return sorted.sort((a, b) => b.rating - a.rating);
  return products;
};
