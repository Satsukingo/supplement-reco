import { z } from "zod";

export const Gender = z.enum(["male", "female", "other"]);
export type Gender = z.infer<typeof Gender>;

export const LifestyleInput = z.object({
  eatingOutFrequency: z.enum(["rare", "sometimes", "often", "daily"]),
  sleepHours: z.enum(["lt5", "5to6", "6to7", "7to8", "gte8"]),
  exerciseFrequency: z.enum(["none", "weekly", "few", "daily"]),
  alcoholFrequency: z.enum(["none", "weekly", "few", "daily"]),
  smoking: z.boolean(),
});
export type LifestyleInput = z.infer<typeof LifestyleInput>;

export const ConcernId = z.enum([
  "thinning_hair",
  "low_libido",
  "skin_trouble",
  "weight_management",
  "fatigue_overwork",
  "frequent_dining_out",
  "eye_strain",
  "joint_pain",
  "stress_sleep",
  "immunity",
]);
export type ConcernId = z.infer<typeof ConcernId>;

export const DiagnosisInput = z.object({
  gender: Gender,
  age: z.number().int().min(18).max(99),
  lifestyle: LifestyleInput,
  concerns: z.array(ConcernId).min(1).max(5),
});
export type DiagnosisInput = z.infer<typeof DiagnosisInput>;

export type NutrientId =
  | "zinc"
  | "biotin"
  | "iron"
  | "vitamin_b_complex"
  | "vitamin_c"
  | "vitamin_d"
  | "vitamin_e"
  | "vitamin_a"
  | "magnesium"
  | "calcium"
  | "omega_3"
  | "protein"
  | "l_cystine"
  | "maca"
  | "arginine"
  | "collagen"
  | "hyaluronic_acid"
  | "lutein"
  | "glucosamine"
  | "gaba"
  | "lactoferrin"
  | "ornithine"
  | "turmeric"
  | "coq10";

export type NutrientInfo = {
  id: NutrientId;
  name: string;
  shortDescription: string;
};

export type ConcernNutrientWeight = {
  concern: ConcernId;
  nutrient: NutrientId;
  weight: number;
};

export type RecommendedNutrient = {
  nutrient: NutrientId;
  name: string;
  score: number;
  reasons: string[];
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  country: "domestic" | "overseas";
  price: number;
  asp: "a8" | "moshimo" | "valuecommerce" | "rakuten" | "amazon" | "iherb" | "direct";
  affiliateUrl: string;
  affiliateRate: number;
  reviewCount: number;
  targetNutrients: NutrientId[];
};

export type RecommendedProduct = {
  product: Product;
  matchedNutrients: NutrientId[];
  matchScore: number;
};

export type DiagnosisResult = {
  recommendedNutrients: RecommendedNutrient[];
  recommendedProducts: RecommendedProduct[];
};
