import type { ConcernId } from "./types";
import { CONCERN_KEYWORDS } from "./concern-keywords";

export type ClassifiedConcern = {
  concern: ConcernId;
  score: number;
  matchedKeywords: string[];
};

export type ClassifyOptions = {
  /** スコアがこの値未満のカテゴリは候補に含めない。既定 0.8 */
  threshold?: number;
  /** 返すカテゴリの最大数。既定 5（DiagnosisInput.concerns の上限と一致） */
  maxResults?: number;
};

/**
 * 自由記述テキストから悩みカテゴリを推定する。
 * 現状はキーワード辞書ベース。将来 LLM 版に差し替える際もこのシグネチャを維持する。
 */
export function classifyConcerns(text: string, opts: ClassifyOptions = {}): ClassifiedConcern[] {
  const threshold = opts.threshold ?? 0.8;
  const maxResults = opts.maxResults ?? 5;
  const normalized = normalize(text);

  const results: ClassifiedConcern[] = [];

  for (const [concernId, keywords] of Object.entries(CONCERN_KEYWORDS) as [
    ConcernId,
    typeof CONCERN_KEYWORDS[ConcernId],
  ][]) {
    let score = 0;
    const matched: string[] = [];
    for (const kw of keywords) {
      const pattern = normalize(kw.pattern);
      if (normalized.includes(pattern)) {
        score += kw.weight;
        matched.push(kw.pattern);
      }
    }
    if (score >= threshold) {
      results.push({ concern: concernId, score: Number(score.toFixed(2)), matchedKeywords: matched });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, maxResults);
}

/**
 * 表記ゆれ吸収の最小限の正規化。
 * - 全角英数→半角
 * - 大文字→小文字
 * - スペース除去
 */
function normalize(s: string): string {
  return s
    .normalize("NFKC")
    .replace(/\s+/g, "")
    .toLowerCase();
}
