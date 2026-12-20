import { describe, expect, it } from "vitest";
import {
  ALL_CATEGORIES,
  categoryLabel,
  filterProducts,
  getCategories,
  isSort,
  sortProducts,
} from "./catalogFilters";

const products = [
  { id: 1, title: "Red Lipstick", category: "beauty", price: 12, rating: 4 },
  { id: 2, title: "Office Chair", category: "furniture", price: 90, rating: 3 },
  { id: 3, title: "Red Sofa", category: "furniture", price: 400, rating: 5 },
  {
    id: 4,
    title: "Table Lamp",
    category: "home-decoration",
    price: 30,
    rating: 2,
  },
];

const ids = (list) => list.map((product) => product.id);

describe("catalogFilters", () => {
  it("turns a category value into a readable label", () => {
    expect(categoryLabel("home-decoration")).toBe("Home Decoration");
  });

  it("lists All first, then the categories by name without repeats", () => {
    expect(getCategories(products).map((c) => c.value)).toEqual([
      ALL_CATEGORIES,
      "beauty",
      "furniture",
      "home-decoration",
    ]);
  });

  it("filters by category and by text in the title, ignoring case", () => {
    expect(
      ids(filterProducts(products, { category: "furniture", query: "" })),
    ).toEqual([2, 3]);
    expect(
      ids(
        filterProducts(products, { category: ALL_CATEGORIES, query: " RED " }),
      ),
    ).toEqual([1, 3]);
    expect(
      filterProducts(products, { category: "beauty", query: "sofa" }),
    ).toEqual([]);
  });

  it("sorts by price and rating without changing the original list", () => {
    expect(ids(sortProducts(products, "price-asc"))).toEqual([1, 4, 2, 3]);
    expect(ids(sortProducts(products, "price-desc"))).toEqual([3, 2, 4, 1]);
    expect(ids(sortProducts(products, "rating"))).toEqual([3, 1, 2, 4]);
    expect(ids(products)).toEqual([1, 2, 3, 4]);
  });

  it("keeps the order for an unknown sort and recognises real ones", () => {
    expect(sortProducts(products, "nonsense")).toBe(products);
    expect(isSort("rating")).toBe(true);
    expect(isSort("nonsense")).toBe(false);
  });
});
