import { describe, it, expect } from "vitest";
import { totalPrice, emptySelection } from "./custom";

describe("custom box price", () => {
  it("adds up every chosen option", () => {
    const s = emptySelection();
    s.box = ["tin"]; s.alcohol = ["gin"]; s.sweets = ["pralines", "candy"]; s.flowers = ["none"];
    expect(totalPrice(s)).toBe(400 + 1200 + 300 + 150);
  });
});
