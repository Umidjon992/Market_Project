import { describe, expect, it } from "vitest";
import {
  ALL_CATEGORIES,
  categoryLabel,
  filterProducts,
  getBrands,
  getCategories,
  isSort,
  sortProducts,
  toNumber,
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

  describe("extra filters", () => {
    const shop = [
      {
        id: 1,
        title: "Phone A",
        category: "phones",
        brand: "Acme",
        price: 100,
        rating: 4.6,
        stock: 3,
        discountPercentage: 5,
      },
      {
        id: 2,
        title: "Phone B",
        category: "phones",
        brand: "Zeta",
        price: 300,
        rating: 3.9,
        stock: 0,
        discountPercentage: 20,
      },
      {
        id: 3,
        title: "Lamp",
        category: "home",
        brand: "Acme",
        price: 40,
        rating: 4.1,
        stock: 9,
      },
      {
        id: 4,
        title: "Apple",
        category: "food",
        price: 2,
        rating: 4.9,
        stock: 50,
        discountPercentage: 12,
      },
    ];

    it("filters by price from and to", () => {
      expect(
        ids(filterProducts(shop, { minPrice: 40, maxPrice: 100 })),
      ).toEqual([1, 3]);
      expect(ids(filterProducts(shop, { maxPrice: 2 }))).toEqual([4]);
    });

    it("filters by rating, stock and brand", () => {
      expect(ids(filterProducts(shop, { minRating: 4.5 }))).toEqual([1, 4]);
      expect(ids(filterProducts(shop, { inStock: true }))).toEqual([1, 3, 4]);
      expect(ids(filterProducts(shop, { brand: "Acme" }))).toEqual([1, 3]);
    });

    it("searches in the brand as well as in the name", () => {
      expect(ids(filterProducts(shop, { query: "zeta" }))).toEqual([2]);
      expect(ids(filterProducts(shop, { query: "apple" }))).toEqual([4]);
    });

    it("lists the brands of a category by name, without empty ones", () => {
      expect(getBrands(shop)).toEqual(["Acme", "Zeta"]);
      expect(getBrands(shop, "home")).toEqual(["Acme"]);
      expect(getBrands(shop, "food")).toEqual([]);
    });

    it("sorts by the size of the discount", () => {
      expect(ids(sortProducts(shop, "discount"))).toEqual([2, 4, 1, 3]);
    });

    it("reads numbers from the address bar", () => {
      expect(toNumber("120")).toBe(120);
      expect(toNumber("")).toBeNull();
      expect(toNumber(null)).toBeNull();
      expect(toNumber("abc")).toBeNull();
      expect(toNumber("-5")).toBeNull();
    });
  });
});
