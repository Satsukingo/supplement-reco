/**
 * 薬機法・景品表示法上、健康食品（サプリメント）の文脈で
 * 効能効果の断定や治療を想起させる表現はNG。
 * このリストは初版・例示であり、社外の薬事チェック委託前提で運用する。
 *
 * 検査単位: 文字列。日本語は語境界がないため部分一致でチェックする。
 */
export const NG_WORDS: { word: string; reason: string }[] = [
  // 効能効果の断定
  { word: "治る", reason: "医薬品的な効能効果の断定表現" },
  { word: "治す", reason: "医薬品的な効能効果の断定表現" },
  { word: "完治", reason: "医薬品的な効能効果の断定表現" },
  { word: "効く", reason: "効能効果の断定（健康食品では原則NG）" },
  { word: "効きます", reason: "効能効果の断定" },
  { word: "効果があります", reason: "効能効果の断定" },
  // 部位への直接作用・症状改善
  { word: "髪が生える", reason: "発毛効能の標榜（化粧品・医薬部外品でないとNG）" },
  { word: "発毛効果", reason: "発毛効能の標榜" },
  { word: "薄毛が改善", reason: "症状改善の断定" },
  { word: "シミが消える", reason: "症状改善の断定" },
  { word: "シワが消える", reason: "症状改善の断定" },
  { word: "ニキビが治る", reason: "皮膚症状の治療効果の標榜" },
  // ダイエット標榜
  { word: "飲むだけで痩せる", reason: "ダイエット効果の不当表示" },
  { word: "飲むだけでやせる", reason: "ダイエット効果の不当表示" },
  { word: "短期間で痩せる", reason: "ダイエット効果の断定" },
  // 性的機能標榜
  { word: "精力増強", reason: "性機能向上の効能標榜" },
  { word: "ED改善", reason: "医薬品的効能の標榜" },
  // 病気の治療・予防
  { word: "がんに効く", reason: "病気の治療・予防の標榜" },
  { word: "糖尿病が治る", reason: "病気の治療・予防の標榜" },
  { word: "高血圧を下げる", reason: "病気の治療・予防の標榜" },
  // 安全性の絶対表現
  { word: "副作用なし", reason: "安全性の絶対的表現" },
  { word: "100%安全", reason: "安全性の絶対的表現" },
  // 最大級表現
  { word: "日本一", reason: "景表法上、合理的根拠がない最上級表現はNG" },
  { word: "業界No.1", reason: "景表法上、合理的根拠がない最上級表現はNG" },
];

export type NgWordHit = {
  word: string;
  reason: string;
  index: number;
  snippet: string;
};

export function scanForNgWords(text: string): NgWordHit[] {
  const hits: NgWordHit[] = [];
  for (const { word, reason } of NG_WORDS) {
    let from = 0;
    while (true) {
      const idx = text.indexOf(word, from);
      if (idx === -1) break;
      const start = Math.max(0, idx - 15);
      const end = Math.min(text.length, idx + word.length + 15);
      hits.push({ word, reason, index: idx, snippet: text.slice(start, end) });
      from = idx + word.length;
    }
  }
  return hits;
}
