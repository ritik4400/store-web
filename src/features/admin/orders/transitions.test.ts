import { describe, expect, it } from "vitest";
import { nextStatuses } from "./transitions";

describe("order status rules", () => {
  it("never skips a step", () => {
    expect(nextStatuses.Pending).toEqual(["Confirmed", "Cancelled"]);
    expect(nextStatuses.Confirmed).toEqual(["Shipped", "Cancelled"]);
    expect(nextStatuses.Shipped).toEqual(["Delivered", "Cancelled"]);
  });

  it("treats Delivered and Cancelled as final", () => {
    expect(nextStatuses.Delivered).toEqual([]);
    expect(nextStatuses.Cancelled).toEqual([]);
  });
});