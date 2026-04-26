import type { ConcernId, DiagnosisInput, NutrientId } from "@/lib/diagnosis/types";

export type PersonaContent = {
  slug: string;
  title: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  empathy: {
    heading: string;
    bullets: string[];
  };
  keyNutrients: NutrientId[];
  concerns: ConcernId[];
  recommendedProductIds: string[];
  faq: { q: string; a: string }[];
  diagnosisPreset: Pick<DiagnosisInput, "gender" | "age" | "concerns">;
};

export const PERSONAS: PersonaContent[] = [
  {
    slug: "30s-male-thinning-hair",
    title: "30代男性の髪のボリューム対策｜不足しがちな栄養素診断",
    metaDescription:
      "30代男性の髪のボリュームが気になる方向けに、不足しがちな栄養素と日常で取り入れたいサプリの組合せを紹介します。",
    hero: {
      eyebrow: "30代・男性・髪のボリューム",
      heading: "鏡を見るたび気になる、\n髪のボリューム。",
      subheading:
        "30代に入ってから「分け目が広くなった気がする」「シャンプー後の抜け毛が増えた」と感じる方へ。栄養面からのセルフケアを始めませんか。",
    },
    empathy: {
      heading: "こんなサインを感じていませんか？",
      bullets: [
        "朝のスタイリングが決まりにくい",
        "枕やドライヤー後の抜け毛が増えた",
        "外食が多く、栄養バランスが偏りがち",
        "睡眠時間が不規則で十分にとれていない",
      ],
    },
    keyNutrients: ["zinc", "biotin", "l_cystine", "vitamin_b_complex", "protein"],
    concerns: ["thinning_hair"],
    recommendedProductIds: ["fancl-hair-set", "dhc-zinc", "now-biotin"],
    faq: [
      {
        q: "サプリだけで髪が増えますか？",
        a: "サプリは食事で不足しがちな栄養素を補うためのものであり、特定の症状の改善や効能効果を保証するものではありません。気になる症状がある場合は皮膚科等の医療機関にご相談ください。",
      },
      {
        q: "どのくらい続ければ良いですか？",
        a: "一般に栄養素の働きは継続的な摂取が前提となります。生活習慣の見直しと併せて、3〜6ヶ月単位での継続が目安とされることが多いです。",
      },
    ],
    diagnosisPreset: { gender: "male", age: 35, concerns: ["thinning_hair"] },
  },
  {
    slug: "40s-male-low-libido",
    title: "40代男性の活力サポート｜気になる方の栄養素診断",
    metaDescription:
      "40代に入りパワーや活力の低下が気になる男性向けに、不足しがちな栄養素とサプリ提案を行う診断ページです。",
    hero: {
      eyebrow: "40代・男性・活力サポート",
      heading: "40代からの、\n自分のための土台づくり。",
      subheading:
        "仕事も家庭も忙しい毎日。なんとなくの疲れや活力の低下を感じる方へ、栄養面のセルフケアから始めましょう。",
    },
    empathy: {
      heading: "こんなお悩みありませんか？",
      bullets: [
        "以前ほど休んでも疲れが抜けない",
        "出張や会食が多く食生活が乱れがち",
        "運動の習慣が途絶えている",
        "亜鉛などのミネラル不足が気になる",
      ],
    },
    keyNutrients: ["zinc", "maca", "arginine", "vitamin_b_complex"],
    concerns: ["low_libido", "fatigue_overwork"],
    recommendedProductIds: ["dhc-maca", "dhc-zinc", "asahi-dear-natura-bcomplex"],
    faq: [
      {
        q: "サプリで活力が戻りますか？",
        a: "サプリメントは食事で不足しがちな栄養素の補助を目的とするものであり、特定の効能効果を保証するものではありません。気になる症状がある場合は医療機関にご相談ください。",
      },
      {
        q: "毎日飲むのが大変です",
        a: "1日1〜2粒タイプの製品を選ぶ、習慣化しやすい時間帯（食後など）を決める、週単位で続けるなど工夫すると無理なく続けやすいです。",
      },
    ],
    diagnosisPreset: { gender: "male", age: 45, concerns: ["low_libido", "fatigue_overwork"] },
  },
  {
    slug: "20s-female-skin-trouble",
    title: "多忙な20代女性の肌乱れケア｜栄養素から整える",
    metaDescription:
      "残業や生活リズムの乱れで肌の調子が気になる20代女性向けに、不足しがちな栄養素とサプリの組合せを提案します。",
    hero: {
      eyebrow: "20代・女性・肌の不調",
      heading: "毎日忙しいあなたの肌、\n栄養面から整える。",
      subheading:
        "外食・夜更かし・ストレスが続くと、肌の調子は揺らぎがち。コスメの前にまずは栄養面のチェックを。",
    },
    empathy: {
      heading: "こんなことありませんか？",
      bullets: [
        "ファンデのノリが日によって違う",
        "コンビニ食や外食が中心の生活",
        "睡眠時間が6時間未満の日が多い",
        "鉄分不足を健康診断で指摘された",
      ],
    },
    keyNutrients: ["vitamin_c", "vitamin_b_complex", "vitamin_e", "iron", "collagen"],
    concerns: ["skin_trouble", "fatigue_overwork"],
    recommendedProductIds: ["fancl-bihaku-collagen", "dhc-vitc", "now-iron-bisglycinate"],
    faq: [
      {
        q: "コラーゲンは飲んで意味ありますか？",
        a: "コラーゲンの摂取は栄養補給を目的とするもので、特定の美容効果を保証するものではありません。日々の食事で不足しがちな栄養素を補う目的での利用を想定しています。",
      },
      {
        q: "ピル等を服用中でも大丈夫？",
        a: "服用中の薬がある場合は、ご自身の医師・薬剤師にご相談のうえ摂取を判断してください。",
      },
    ],
    diagnosisPreset: { gender: "female", age: 27, concerns: ["skin_trouble", "fatigue_overwork"] },
  },
  {
    slug: "20s-female-weight-management",
    title: "美容に気を遣う20代女性のスタイル維持サポート",
    metaDescription:
      "美容や体型維持を意識する20代女性向けに、栄養バランスの観点からスタイル維持をサポートするサプリの組合せを紹介します。",
    hero: {
      eyebrow: "20代・女性・スタイル維持",
      heading: "がんばる毎日に、\n栄養設計の味方を。",
      subheading:
        "食事制限や運動を頑張っても、栄養が偏れば結果は揺らぎがち。たんぱく質とビタミンB群を軸に整えましょう。",
    },
    empathy: {
      heading: "こんな時に頼りになります",
      bullets: [
        "朝食を抜きがち、ランチがサラダだけ",
        "ジムやヨガを習慣にしている",
        "甘いものや間食をコントロールしたい",
        "鉄分・ビタミン不足が気になる",
      ],
    },
    keyNutrients: ["protein", "vitamin_b_complex", "iron", "vitamin_c"],
    concerns: ["weight_management", "skin_trouble"],
    recommendedProductIds: ["myprotein-impact-whey", "asahi-dear-natura-bcomplex", "dhc-vitc"],
    faq: [
      {
        q: "プロテインはダイエットに良いですか？",
        a: "プロテインはたんぱく質補給を目的とした栄養補助食品です。特定のダイエット効果を保証するものではありません。1日の総摂取カロリーや運動と合わせて活用するのが基本です。",
      },
      {
        q: "1日に何回飲めば良いですか？",
        a: "目的や食事量によりますが、製品ごとの推奨摂取目安を確認してください。",
      },
    ],
    diagnosisPreset: { gender: "female", age: 26, concerns: ["weight_management", "skin_trouble"] },
  },
  {
    slug: "frequent-dining-out",
    title: "会食が多い人のための栄養素チェック",
    metaDescription:
      "接待や会食が多くお酒や脂質の多い食事が続く方向けに、不足しがちな栄養素とサプリの組合せを紹介します。",
    hero: {
      eyebrow: "会食・接待が多い方へ",
      heading: "外飲みが続く週末、\n体のメンテナンスを忘れずに。",
      subheading:
        "アルコールや脂質の多い食事は、ビタミンB群や肝臓ケア素材の需要を高めます。翌日に響かせない準備を。",
    },
    empathy: {
      heading: "心当たりはありませんか？",
      bullets: [
        "週3回以上の会食・飲み会が当たり前",
        "深夜の食事や〆のラーメンが多い",
        "翌朝のだるさ・むくみが気になる",
        "健康診断の数値が気になりはじめた",
      ],
    },
    keyNutrients: ["ornithine", "turmeric", "vitamin_b_complex", "lactoferrin"],
    concerns: ["frequent_dining_out", "fatigue_overwork"],
    recommendedProductIds: [
      "kobayashi-ornithine",
      "house-ukon-no-chikara",
      "asahi-dear-natura-bcomplex",
    ],
    faq: [
      {
        q: "翌朝のつらさにどう向き合えますか？",
        a: "ご紹介する素材は栄養補給を目的としたもので、二日酔いの治療や予防効果を保証するものではありません。飲酒は適量を守ることが基本です。",
      },
      {
        q: "飲む前と後、どちらが良いですか？",
        a: "製品ごとの推奨摂取タイミングをご確認ください。一般的には継続的な摂取が前提です。",
      },
    ],
    diagnosisPreset: {
      gender: "male",
      age: 38,
      concerns: ["frequent_dining_out", "fatigue_overwork"],
    },
  },
];

export function getPersonaBySlug(slug: string): PersonaContent | undefined {
  return PERSONAS.find((p) => p.slug === slug);
}
