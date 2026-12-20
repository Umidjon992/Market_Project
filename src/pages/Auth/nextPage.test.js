import { describe, expect, it } from "vitest";
import { getNextPage, withNext } from "./nextPage";

const params = (query) => new URLSearchParams(query);

describe("nextPage", () => {
  it("goes home when nothing is asked", () => {
    expect(getNextPage(params(""))).toBe("/");
  });

  it("goes to a page of this site", () => {
    expect(getNextPage(params("next=/checkout"))).toBe("/checkout");
  });

  it("never leaves the site", () => {
    expect(getNextPage(params("next=https://example.com"))).toBe("/");
    expect(getNextPage(params("next=//example.com"))).toBe("/");
  });

  it("carries the next page to another link", () => {
    expect(withNext("/register", "/checkout")).toBe(
      "/register?next=%2Fcheckout",
    );
    expect(withNext("/register", "/")).toBe("/register");
  });
});
