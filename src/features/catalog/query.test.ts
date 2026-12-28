import { describe, expect, it } from "vitest";
import { parseProductQuery, toQueryString } from "./query";

describe("parseProductQuery", () => {
  it("drops values the API would reject", () => {
    const query = parseProductQuery({ categoryId: "abc", sort: "Cheapest", page: "-2", minPrice: "x" });

    expect(toQueryString(query)).toBe("");
  });

  it("swaps a reversed price range", () => {
    expect(parseProductQuery({ minPrice: "500", maxPrice: "100" })).toMatchObject({ minPrice: 100, maxPrice: 500 });
  });

  it("trims and limits the search text", () => {
    expect(parseProductQuery({ search: `  ${"a".repeat(150)}  ` }).search).toHaveLength(100);
  });

  it("ignores repeated parameters", () => {
    expect(parseProductQuery({ search: ["a", "b"] }).search).toBeUndefined();
  });
});