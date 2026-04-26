import type { ConcernId, ConcernNutrientWeight, NutrientId, NutrientInfo } from "./types";

export const NUTRIENTS: Record<NutrientId, NutrientInfo> = {
  zinc: { id: "zinc", name: "亜鉛", shortDescription: "皮膚・髪・粘膜の健康維持に関わるミネラル" },
  biotin: { id: "biotin", name: "ビオチン", shortDescription: "皮膚・毛髪の健康維持に関わるビタミンB群" },
  iron: { id: "iron", name: "鉄", shortDescription: "赤血球の材料、貧血予防に関わるミネラル" },
  vitamin_b_complex: { id: "vitamin_b_complex", name: "ビタミンB群", shortDescription: "エネルギー代謝・皮膚や粘膜の健康維持に関わる" },
  vitamin_c: { id: "vitamin_c", name: "ビタミンC", shortDescription: "コラーゲン生成・抗酸化に関わるビタミン" },
  vitamin_d: { id: "vitamin_d", name: "ビタミンD", shortDescription: "カルシウムの吸収・骨や免疫に関わる" },
  vitamin_e: { id: "vitamin_e", name: "ビタミンE", shortDescription: "抗酸化作用が知られるビタミン" },
  vitamin_a: { id: "vitamin_a", name: "ビタミンA", shortDescription: "皮膚・粘膜・視覚の健康維持に関わる" },
  magnesium: { id: "magnesium", name: "マグネシウム", shortDescription: "神経・筋肉の働きに関わるミネラル" },
  calcium: { id: "calcium", name: "カルシウム", shortDescription: "骨や歯の健康維持に関わるミネラル" },
  omega_3: { id: "omega_3", name: "オメガ3 (EPA/DHA)", shortDescription: "魚由来の必須脂肪酸" },
  protein: { id: "protein", name: "たんぱく質", shortDescription: "筋肉・髪・肌の材料となる栄養素" },
  l_cystine: { id: "l_cystine", name: "L-シスチン", shortDescription: "髪や肌に多く含まれるアミノ酸" },
  maca: { id: "maca", name: "マカ", shortDescription: "ペルー原産の植物由来素材" },
  arginine: { id: "arginine", name: "アルギニン", shortDescription: "アミノ酸の一種" },
  collagen: { id: "collagen", name: "コラーゲン", shortDescription: "肌・関節等に多く含まれるタンパク質" },
  hyaluronic_acid: { id: "hyaluronic_acid", name: "ヒアルロン酸", shortDescription: "肌や関節の潤い成分として知られる" },
  lutein: { id: "lutein", name: "ルテイン", shortDescription: "目の健康サポート素材として知られる" },
  glucosamine: { id: "glucosamine", name: "グルコサミン", shortDescription: "関節サポート素材として知られる" },
  gaba: { id: "gaba", name: "GABA", shortDescription: "リラックス成分として知られるアミノ酸" },
  lactoferrin: { id: "lactoferrin", name: "ラクトフェリン", shortDescription: "母乳等に含まれるタンパク質" },
  ornithine: { id: "ornithine", name: "オルニチン", shortDescription: "しじみ等に多く含まれるアミノ酸" },
  turmeric: { id: "turmeric", name: "ウコン (クルクミン)", shortDescription: "ウコン由来のポリフェノール" },
  coq10: { id: "coq10", name: "コエンザイムQ10", shortDescription: "エネルギー産生に関わる素材" },
};

export const CONCERN_LABELS: Record<ConcernId, string> = {
  thinning_hair: "髪のボリュームが気になる",
  low_libido: "活力・パワーの低下を感じる",
  skin_trouble: "肌荒れ・乾燥が気になる",
  weight_management: "スタイルを維持したい",
  fatigue_overwork: "日々の疲労感が抜けない",
  frequent_dining_out: "外食・会食が多い",
  eye_strain: "目の疲れが気になる",
  joint_pain: "関節の調子が気になる",
  stress_sleep: "ストレス・睡眠の質が気になる",
  immunity: "体調を崩しやすい",
};

/**
 * 悩み⇔栄養素の重みづけテーブル（初版・将来CMS化）。
 * weight: 1.0 = 主要素、0.6 = 補助、0.3 = 関連
 */
export const CONCERN_NUTRIENT_WEIGHTS: ConcernNutrientWeight[] = [
  { concern: "thinning_hair", nutrient: "zinc", weight: 1.0 },
  { concern: "thinning_hair", nutrient: "biotin", weight: 1.0 },
  { concern: "thinning_hair", nutrient: "l_cystine", weight: 0.8 },
  { concern: "thinning_hair", nutrient: "protein", weight: 0.6 },
  { concern: "thinning_hair", nutrient: "vitamin_b_complex", weight: 0.6 },

  { concern: "low_libido", nutrient: "zinc", weight: 1.0 },
  { concern: "low_libido", nutrient: "maca", weight: 0.8 },
  { concern: "low_libido", nutrient: "arginine", weight: 0.8 },
  { concern: "low_libido", nutrient: "vitamin_b_complex", weight: 0.4 },

  { concern: "skin_trouble", nutrient: "vitamin_c", weight: 1.0 },
  { concern: "skin_trouble", nutrient: "vitamin_b_complex", weight: 0.8 },
  { concern: "skin_trouble", nutrient: "vitamin_e", weight: 0.6 },
  { concern: "skin_trouble", nutrient: "collagen", weight: 0.6 },
  { concern: "skin_trouble", nutrient: "hyaluronic_acid", weight: 0.4 },

  { concern: "weight_management", nutrient: "protein", weight: 1.0 },
  { concern: "weight_management", nutrient: "vitamin_b_complex", weight: 0.6 },
  { concern: "weight_management", nutrient: "iron", weight: 0.4 },

  { concern: "fatigue_overwork", nutrient: "vitamin_b_complex", weight: 1.0 },
  { concern: "fatigue_overwork", nutrient: "iron", weight: 0.6 },
  { concern: "fatigue_overwork", nutrient: "coq10", weight: 0.6 },
  { concern: "fatigue_overwork", nutrient: "magnesium", weight: 0.4 },

  { concern: "frequent_dining_out", nutrient: "ornithine", weight: 0.8 },
  { concern: "frequent_dining_out", nutrient: "turmeric", weight: 0.8 },
  { concern: "frequent_dining_out", nutrient: "vitamin_b_complex", weight: 0.6 },
  { concern: "frequent_dining_out", nutrient: "lactoferrin", weight: 0.4 },

  { concern: "eye_strain", nutrient: "lutein", weight: 1.0 },
  { concern: "eye_strain", nutrient: "vitamin_a", weight: 0.6 },

  { concern: "joint_pain", nutrient: "glucosamine", weight: 1.0 },
  { concern: "joint_pain", nutrient: "omega_3", weight: 0.6 },
  { concern: "joint_pain", nutrient: "collagen", weight: 0.4 },

  { concern: "stress_sleep", nutrient: "gaba", weight: 1.0 },
  { concern: "stress_sleep", nutrient: "magnesium", weight: 0.8 },
  { concern: "stress_sleep", nutrient: "vitamin_b_complex", weight: 0.4 },

  { concern: "immunity", nutrient: "vitamin_c", weight: 0.8 },
  { concern: "immunity", nutrient: "vitamin_d", weight: 1.0 },
  { concern: "immunity", nutrient: "zinc", weight: 0.6 },
  { concern: "immunity", nutrient: "lactoferrin", weight: 0.4 },
];
