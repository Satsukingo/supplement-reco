/**
 * 特設PRページ。
 * 通常のランキング（口コミ件数順）と異なり、アフィリエイト単価の高い順で並べる。
 * 必ず「PR」「広告」「成果報酬を受け取る場合があります」表記を入れる（景表法のステマ規制）。
 */
export type PrFeature = {
  slug: string;
  title: string;
  description: string;
  productIds: string[];
};

export const PR_FEATURES: PrFeature[] = [
  {
    slug: "scalp-care-2026",
    title: "【PR】2026年・大人のスカルプケア特集",
    description:
      "30代以降の髪の悩みに向き合うために、注目素材を含む厳選サプリをまとめてご紹介します。",
    productIds: [
      "fancl-hair-set",
      "now-biotin",
      "dhc-zinc",
      "asahi-dear-natura-bcomplex",
    ],
  },
  {
    slug: "skincare-inner",
    title: "【PR】内側から整えるインナーケア特集",
    description:
      "肌の調子が気になる多忙な毎日に、ビタミンC・コラーゲン系の人気サプリをセレクト。",
    productIds: [
      "fancl-bihaku-collagen",
      "shiseido-the-collagen",
      "dhc-vitc",
      "now-iron-bisglycinate",
    ],
  },
  {
    slug: "active-lifestyle",
    title: "【PR】アクティブな毎日を支える栄養設計",
    description: "プロテイン・ビタミン・ミネラルの王道アイテムをまとめてご紹介します。",
    productIds: [
      "myprotein-impact-whey",
      "savas-aqua-whey",
      "asahi-dear-natura-bcomplex",
      "now-magnesium",
      "asahi-dear-natura-vitd",
    ],
  },
];

export function getPrFeatureBySlug(slug: string): PrFeature | undefined {
  return PR_FEATURES.find((f) => f.slug === slug);
}
