import { describe, it, expect } from "vitest";
import { totalPrice, emptySelection, toggleOption, type Step } from "./custom";

const steps: Step[] = [
  { id: "box", multi: false, sort: 1, mk: "Кутија", en: "Box", options: [
    { id: "tin", price: 400, sort: 1, mk: "", en: "" }, { id: "wood", price: 500, sort: 2, mk: "", en: "" }] },
  { id: "sweets", multi: true, sort: 2, mk: "Слатки", en: "Sweets", options: [
    { id: "p", price: 300, sort: 1, mk: "", en: "" }, { id: "c", price: 150, sort: 2, mk: "", en: "" }] },
];

describe("custom box price", () => {
  it("adds the price of every chosen option", () => {
    let s = emptySelection();
    s = toggleOption(steps[0]!, s, "tin");
    s = toggleOption(steps[1]!, s, "p");
    s = toggleOption(steps[1]!, s, "c");
    expect(totalPrice(steps, s)).toBe(400 + 300 + 150);
  });
  it("single-choice steps keep only the latest pick", () => {
    let s = toggleOption(steps[0]!, emptySelection(), "tin");
    s = toggleOption(steps[0]!, s, "wood");
    expect(totalPrice(steps, s)).toBe(500);
  });
});
