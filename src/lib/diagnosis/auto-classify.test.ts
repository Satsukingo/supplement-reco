import { describe, expect, it } from "vitest";
import { classifyConcerns } from "./auto-classify";

describe("classifyConcerns", () => {
  it("「最近髪のボリュームが気になる」→ thinning_hair が最上位", () => {
    const r = classifyConcerns("最近髪のボリュームが気になる");
    expect(r[0]?.concern).toBe("thinning_hair");
  });

  it("「残業続きで肌も荒れてきた」→ skin_trouble と fatigue_overwork を含む", () => {
    const r = classifyConcerns("残業続きで肌も荒れてきた");
    const ids = r.map((x) => x.concern);
    expect(ids).toContain("skin_trouble");
    expect(ids).toContain("fatigue_overwork");
  });

  it("「会食が多くて二日酔いがつらい」→ frequent_dining_out", () => {
    const r = classifyConcerns("会食が多くて二日酔いがつらい");
    expect(r[0]?.concern).toBe("frequent_dining_out");
  });

  it("「ジムに通って痩せたい、スタイル維持したい」→ weight_management", () => {
    const r = classifyConcerns("ジムに通って痩せたい、スタイル維持したい");
    expect(r[0]?.concern).toBe("weight_management");
  });

  it("「最近ストレスで眠れない」→ stress_sleep", () => {
    const r = classifyConcerns("最近ストレスで眠れない");
    expect(r[0]?.concern).toBe("stress_sleep");
  });

  it("関係ない文章では候補が空 or スコア低", () => {
    const r = classifyConcerns("今日は天気が良くて気持ちいい");
    expect(r.length).toBe(0);
  });

  it("複数カテゴリを上限内に絞る", () => {
    const r = classifyConcerns(
      "薄毛と肌荒れと外食と疲れと膝が痛いし眠れないし免疫も気になる",
    );
    expect(r.length).toBeLessThanOrEqual(5);
  });

  it("全角・半角・大小文字の差異を吸収", () => {
    const r = classifyConcerns("ＥＤが気になる");
    expect(r[0]?.concern).toBe("low_libido");
  });
});
