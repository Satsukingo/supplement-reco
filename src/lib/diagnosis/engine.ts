import type {
  DiagnosisInput,
  DiagnosisResult,
  NutrientId,
  Product,
  RecommendedNutrient,
  RecommendedProduct,
} from "./types";
import { CONCERN_LABELS, CONCERN_NUTRIENT_WEIGHTS, NUTRIENTS } from "./nutrient-map";

/**
 * 生活習慣による不足栄養素の上乗せ重み。
 * 例: 外食が多い→ビタミンB群/食物繊維系が不足しがち、睡眠不足→マグネシウム等
 */
function lifestyleAdjustments(input: DiagnosisInput): Map<NutrientId, { score: number; reason: string }> {
  const adj = new Map<NutrientId, { score: number; reason: string }>();
  const add = (n: NutrientId, score: number, reason: string) => {
    const cur = adj.get(n);
    if (cur) adj.set(n, { score: cur.score + score, reason: cur.reason });
    else adj.set(n, { score, reason });
  };

  if (input.lifestyle.eatingOutFrequency === "often" || input.lifestyle.eatingOutFrequency === "daily") {
    add("vitamin_b_complex", 0.5, "外食が多く、ビタミンB群が不足しがち");
    add("magnesium", 0.3, "外食中心の食事ではマグネシウムが不足しがち");
  }
  if (input.lifestyle.sleepHours === "lt5" || input.lifestyle.sleepHours === "5to6") {
    add("magnesium", 0.4, "睡眠時間が短く、マグネシウムの需要が高まりやすい");
    add("gaba", 0.3, "睡眠の質サポート目的で候補");
  }
  if (input.lifestyle.alcoholFrequency === "few" || input.lifestyle.alcoholFrequency === "daily") {
    add("ornithine", 0.5, "飲酒頻度が高く、肝機能サポート素材が候補");
    add("turmeric", 0.4, "飲酒頻度が高い人に選ばれやすい素材");
  }
  if (input.lifestyle.exerciseFrequency === "few" || input.lifestyle.exerciseFrequency === "daily") {
    add("protein", 0.4, "運動頻度が高く、たんぱく質の需要増");
  }
  if (input.gender === "female" && input.age < 50) {
    add("iron", 0.4, "女性は鉄の需要が比較的高い傾向");
  }

  return adj;
}

export function diagnose(input: DiagnosisInput, products: Product[] = []): DiagnosisResult {
  const scores = new Map<NutrientId, { score: number; reasons: string[] }>();
  const bump = (n: NutrientId, score: number, reason: string) => {
    const cur = scores.get(n);
    if (cur) {
      cur.score += score;
      if (!cur.reasons.includes(reason)) cur.reasons.push(reason);
    } else {
      scores.set(n, { score, reasons: [reason] });
    }
  };

  for (const concern of input.concerns) {
    const reason = `「${CONCERN_LABELS[concern]}」と関連`;
    for (const w of CONCERN_NUTRIENT_WEIGHTS) {
      if (w.concern === concern) bump(w.nutrient, w.weight, reason);
    }
  }

  for (const [n, info] of lifestyleAdjustments(input)) {
    bump(n, info.score, info.reason);
  }

  const recommendedNutrients: RecommendedNutrient[] = [...scores.entries()]
    .map(([nutrient, v]) => ({
      nutrient,
      name: NUTRIENTS[nutrient].name,
      score: Number(v.score.toFixed(2)),
      reasons: v.reasons,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const recommendedProducts = recommendProducts(recommendedNutrients, products);

  return { recommendedNutrients, recommendedProducts };
}

/**
 * カバー率の高い順に商品を貪欲に選ぶ単純実装（将来は巾着問題ベースに改善）。
 * 同マッチ度の場合は reviewCount 降順。
 */
function recommendProducts(
  recommendedNutrients: RecommendedNutrient[],
  products: Product[],
): RecommendedProduct[] {
  if (products.length === 0) return [];

  const wantedScore = new Map(recommendedNutrients.map((n) => [n.nutrient, n.score]));
  const remaining = new Set(recommendedNutrients.map((n) => n.nutrient));
  const picked: RecommendedProduct[] = [];
  const candidates = [...products];

  while (remaining.size > 0 && picked.length < 4 && candidates.length > 0) {
    let bestIdx = -1;
    let bestScore = -1;
    let bestMatched: NutrientId[] = [];

    for (let i = 0; i < candidates.length; i++) {
      const p = candidates[i];
      const matched = p.targetNutrients.filter((n) => remaining.has(n));
      if (matched.length === 0) continue;
      const score =
        matched.reduce((s, n) => s + (wantedScore.get(n) ?? 0), 0) +
        Math.log10(p.reviewCount + 1) * 0.1;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
        bestMatched = matched;
      }
    }

    if (bestIdx === -1) break;
    const chosen = candidates.splice(bestIdx, 1)[0];
    picked.push({
      product: chosen,
      matchedNutrients: bestMatched,
      matchScore: Number(bestScore.toFixed(2)),
    });
    for (const n of bestMatched) remaining.delete(n);
  }

  return picked;
}
