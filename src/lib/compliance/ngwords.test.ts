import { describe, expect, it } from "vitest";
import { scanForNgWords } from "./ngwords";

describe("scanForNgWords", () => {
  it("クリーンな文章ではヒットなし", () => {
    expect(scanForNgWords("健康的な食生活と栄養バランスを意識しましょう")).toEqual([]);
  });

  it("「治る」を検出する", () => {
    const hits = scanForNgWords("これを飲めば必ず治る");
    expect(hits.some((h) => h.word === "治る")).toBe(true);
  });

  it("「飲むだけで痩せる」を検出する", () => {
    const hits = scanForNgWords("飲むだけで痩せると話題");
    expect(hits.some((h) => h.word === "飲むだけで痩せる")).toBe(true);
  });

  it("複数件をすべて返す", () => {
    const hits = scanForNgWords("治る！効くと評判で副作用なし");
    expect(hits.length).toBeGreaterThanOrEqual(3);
  });
});
