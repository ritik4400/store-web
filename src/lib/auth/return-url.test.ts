import { describe, expect, it } from "vitest";
import { safeReturnUrl } from "./return-url";

describe("safeReturnUrl", () => {
  it("keeps paths on this site", () => {
    expect(safeReturnUrl("/orders?page=2")).toBe("/orders?page=2");
  });

  it.each(["https://evil.example", "//evil.example", "/\\evil.example", "/\t/evil.example", "orders", undefined])(
    "rejects %j",
    (value) => {
      expect(safeReturnUrl(value)).toBe("/");
    },
  );
});