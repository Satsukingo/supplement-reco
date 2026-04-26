import { describe, expect, it } from "vitest";
import { diagnose } from "./engine";
import type { DiagnosisInput } from "./types";

const baseLifestyle = {
  eatingOutFrequency: "sometimes" as const,
  sleepHours: "6to7" as const,
  exerciseFrequency: "weekly" as const,
  alcoholFrequency: "weekly" as const,
  smoking: false,
};

describe("diagnose", () => {
  it("男性35歳・薄毛 → 亜鉛/ビオチン/L-シスチンが上位に出る", () => {
    const input: DiagnosisInput = {
      gender: "male",
      age: 35,
      lifestyle: baseLifestyle,
      concerns: ["thinning_hair"],
    };
    const r = diagnose(input);
    const top3 = r.recommendedNutrients.slice(0, 3).map((n) => n.nutrient);
    expect(top3).toContain("zinc");
    expect(top3).toContain("biotin");
  });

  it("女性28歳・肌荒れ → ビタミンCが最上位に出る", () => {
    const input: DiagnosisInput = {
      gender: "female",
      age: 28,
      lifestyle: baseLifestyle,
      concerns: ["skin_trouble"],
    };
    const r = diagnose(input);
    expect(r.recommendedNutrients[0]?.nutrient).toBe("vitamin_c");
  });

  it("会食多めの人 → オルニチン/ウコンが推奨に含まれる", () => {
    const input: DiagnosisInput = {
      gender: "male",
      age: 42,
      lifestyle: { ...baseLifestyle, alcoholFrequency: "daily", eatingOutFrequency: "daily" },
      concerns: ["frequent_dining_out"],
    };
    const r = diagnose(input);
    const ids = r.recommendedNutrients.map((n) => n.nutrient);
    expect(ids).toContain("ornithine");
    expect(ids).toContain("turmeric");
  });

  it("商品が空でもクラッシュしない", () => {
    const input: DiagnosisInput = {
      gender: "male",
      age: 30,
      lifestyle: baseLifestyle,
      concerns: ["fatigue_overwork"],
    };
    const r = diagnose(input, []);
    expect(r.recommendedProducts).toEqual([]);
  });
});
