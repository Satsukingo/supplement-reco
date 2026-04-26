import type { ConcernId } from "./types";

/**
 * 悩みカテゴリへの自由記述自動マッピング用キーワード辞書。
 *
 * - weight: マッチ時に加算されるスコア。1.0=主要キーワード、0.5=補助、0.3=関連
 * - 表記ゆれ（カタカナ/ひらがな/漢字）を網羅する
 * - 否定文脈（「〜ない」「気にならない」）は単純スコアでは弾けないので、
 *   将来 LLM 版で対応する。現状はキーワードに「気になる」「悩み」を含めて
 *   なるべく肯定文脈に当たるよう設計
 */
export type ConcernKeyword = {
  pattern: string;
  weight: number;
};

export const CONCERN_KEYWORDS: Record<ConcernId, ConcernKeyword[]> = {
  thinning_hair: [
    { pattern: "薄毛", weight: 1.0 },
    { pattern: "抜け毛", weight: 1.0 },
    { pattern: "髪のボリューム", weight: 1.0 },
    { pattern: "髪が薄", weight: 1.0 },
    { pattern: "ハゲ", weight: 1.0 },
    { pattern: "はげ", weight: 1.0 },
    { pattern: "分け目", weight: 0.8 },
    { pattern: "頭皮", weight: 0.6 },
    { pattern: "ヘア", weight: 0.3 },
    { pattern: "髪", weight: 0.3 },
  ],
  low_libido: [
    { pattern: "活力", weight: 1.0 },
    { pattern: "精力", weight: 1.0 },
    { pattern: "性欲", weight: 1.0 },
    { pattern: "中折れ", weight: 1.0 },
    { pattern: "ED", weight: 1.0 },
    { pattern: "やる気が出ない", weight: 0.6 },
    { pattern: "パワー不足", weight: 0.8 },
    { pattern: "テストステロン", weight: 0.8 },
    { pattern: "夜の", weight: 0.5 },
  ],
  skin_trouble: [
    { pattern: "肌荒れ", weight: 1.0 },
    { pattern: "肌の調子", weight: 1.0 },
    { pattern: "肌が荒れ", weight: 1.0 },
    { pattern: "肌も荒れ", weight: 1.0 },
    { pattern: "ニキビ", weight: 1.0 },
    { pattern: "吹き出物", weight: 1.0 },
    { pattern: "乾燥肌", weight: 1.0 },
    { pattern: "肌が乾燥", weight: 1.0 },
    { pattern: "シミ", weight: 0.8 },
    { pattern: "シワ", weight: 0.8 },
    { pattern: "くすみ", weight: 0.8 },
    { pattern: "毛穴", weight: 0.6 },
    { pattern: "肌", weight: 0.4 },
    { pattern: "美肌", weight: 0.6 },
  ],
  weight_management: [
    { pattern: "ダイエット", weight: 1.0 },
    { pattern: "痩せたい", weight: 1.0 },
    { pattern: "やせたい", weight: 1.0 },
    { pattern: "体型維持", weight: 1.0 },
    { pattern: "スタイル維持", weight: 1.0 },
    { pattern: "太りたくない", weight: 1.0 },
    { pattern: "脂肪", weight: 0.6 },
    { pattern: "体重", weight: 0.6 },
    { pattern: "ボディメイク", weight: 0.8 },
    { pattern: "ジム", weight: 0.5 },
  ],
  fatigue_overwork: [
    { pattern: "疲れ", weight: 1.0 },
    { pattern: "疲労", weight: 1.0 },
    { pattern: "だるい", weight: 1.0 },
    { pattern: "倦怠感", weight: 1.0 },
    { pattern: "残業", weight: 0.8 },
    { pattern: "多忙", weight: 0.8 },
    { pattern: "忙しい", weight: 0.6 },
    { pattern: "回復しない", weight: 0.8 },
    { pattern: "やる気", weight: 0.4 },
    { pattern: "元気がない", weight: 0.6 },
  ],
  frequent_dining_out: [
    { pattern: "外食", weight: 1.0 },
    { pattern: "会食", weight: 1.0 },
    { pattern: "接待", weight: 1.0 },
    { pattern: "飲み会", weight: 1.0 },
    { pattern: "二日酔い", weight: 1.0 },
    { pattern: "お酒", weight: 0.8 },
    { pattern: "アルコール", weight: 0.8 },
    { pattern: "深酒", weight: 1.0 },
    { pattern: "飲み過ぎ", weight: 1.0 },
    { pattern: "飲みすぎ", weight: 1.0 },
    { pattern: "肝臓", weight: 0.6 },
  ],
  eye_strain: [
    { pattern: "目の疲れ", weight: 1.0 },
    { pattern: "眼精疲労", weight: 1.0 },
    { pattern: "目が疲れ", weight: 1.0 },
    { pattern: "目がかすむ", weight: 1.0 },
    { pattern: "ドライアイ", weight: 1.0 },
    { pattern: "視界", weight: 0.6 },
    { pattern: "PC作業", weight: 0.6 },
    { pattern: "スマホ", weight: 0.4 },
    { pattern: "モニター", weight: 0.4 },
  ],
  joint_pain: [
    { pattern: "関節", weight: 1.0 },
    { pattern: "膝", weight: 0.8 },
    { pattern: "ひざ", weight: 0.8 },
    { pattern: "腰", weight: 0.6 },
    { pattern: "節々", weight: 1.0 },
    { pattern: "曲げ伸ばし", weight: 0.8 },
    { pattern: "違和感", weight: 0.4 },
    { pattern: "立ち上がり", weight: 0.4 },
  ],
  stress_sleep: [
    { pattern: "ストレス", weight: 1.0 },
    { pattern: "不眠", weight: 1.0 },
    { pattern: "眠れない", weight: 1.0 },
    { pattern: "睡眠の質", weight: 1.0 },
    { pattern: "寝付けない", weight: 1.0 },
    { pattern: "中途覚醒", weight: 1.0 },
    { pattern: "リラックス", weight: 0.6 },
    { pattern: "イライラ", weight: 0.8 },
    { pattern: "緊張", weight: 0.5 },
    { pattern: "気分が落ち込む", weight: 0.6 },
  ],
  immunity: [
    { pattern: "免疫", weight: 1.0 },
    { pattern: "風邪", weight: 1.0 },
    { pattern: "風邪をひきやすい", weight: 1.0 },
    { pattern: "体調を崩しやすい", weight: 1.0 },
    { pattern: "体調管理", weight: 0.6 },
    { pattern: "季節の変わり目", weight: 0.6 },
    { pattern: "喉が痛", weight: 0.6 },
  ],
};
