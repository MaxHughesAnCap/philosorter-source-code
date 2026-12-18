import { describe, expect, test } from "bun:test";
import { philosophies } from "./philosophies";
import { quiz } from "./quiz";

describe("Epistemology results", () => {
  test("Post-structuralism is reachable through Epistemology", () => {
    const branch = quiz["root"]?.options.find((option) => option.label === "Epistemology");
    expect(branch?.to).toBe("q:k1");
    const visited = new Set();
    const results = new Set();
    function visit(id) {
      if (visited.has(id)) return;
      visited.add(id);
      const node = quiz[id];
      expect(node).toBeDefined();
      for (const option of node?.options ?? []) {
        if (option.to.startsWith("q:")) visit(option.to.slice(2));
        else results.add(option.to.slice(2));
      }
    }
    visit("k1");
    expect(results.has("Post-structuralism")).toBe(true);
    expect(philosophies["Post-structuralism"]).toBeDefined();
  });

  test("the new distinction preserves Postmodernism and Critical theory", () => {
    expect(quiz["k11"]?.options.map((option) => option.to)).toEqual([
      "r:Critical theory", "q:k12",
    ]);
    expect(quiz["k12"]?.options.map((option) => option.to)).toEqual([
      "r:Post-structuralism", "r:Postmodernism",
    ]);
  });
});