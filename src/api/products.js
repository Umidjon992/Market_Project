import { CARD_KEYS } from "@/lib/product";
import { request } from "./client";

// Fields a product card needs; the full product is loaded on its own page
const CARD_FIELDS = CARD_KEYS.join(",");

const RELATED_COUNT = 4;

// The whole catalogue (limit=0 means "no limit")
export const getProducts = async () => {
  const data = await request(`/products?limit=0&select=${CARD_FIELDS}`);
  return data.products || [];
};

export const getProduct = (id) => request(`/products/${id}`);

// Other products from the same category, without the product itself
export const getRelatedProducts = async (product) => {
  const data = await request(
    `/products/category/${product.category}?limit=${RELATED_COUNT + 1}&select=${CARD_FIELDS}`,
  );
  return (data.products || [])
    .filter((item) => item.id !== product.id)
    .slice(0, RELATED_COUNT);
};
