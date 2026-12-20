// What the app knows about a product, apart from showing it

// Fields kept for product cards (catalogue, favorites, recently viewed)
export const CARD_KEYS = [
  "id",
  "title",
  "price",
  "thumbnail",
  "category",
  "rating",
  "discountPercentage",
  "stock",
  "brand",
];

// A copy of the product with only the card fields
export const toCard = (product) =>
  Object.fromEntries(
    CARD_KEYS.filter((key) => product[key] !== undefined).map((key) => [
      key,
      product[key],
    ]),
  );

// Smaller discounts are not worth a badge
const MIN_DISCOUNT_PERCENT = 5;

// { percent, oldPrice } for a discounted product, otherwise null.
// `price` is what the buyer pays; the old price is worked out from it.
export const getDiscount = (product) => {
  const percent = Math.round(product.discountPercentage || 0);
  if (percent < MIN_DISCOUNT_PERCENT || percent >= 100) return null;
  return { percent, oldPrice: product.price / (1 - percent / 100) };
};

// How many pieces can be bought. Unknown stock means "no limit".
export const getMaxQty = (product) =>
  typeof product.stock === "number" ? Math.max(product.stock, 0) : Infinity;

// "home-decoration" -> "Home Decoration"
export const categoryLabel = (value) =>
  value
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
