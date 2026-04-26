"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { diagnose } from "@/lib/diagnosis/engine";
import type {
  ConcernId,
  DiagnosisInput,
  DiagnosisResult,
  Gender,
  LifestyleInput,
} from "@/lib/diagnosis/types";
import { CONCERN_LABELS, NUTRIENTS } from "@/lib/diagnosis/nutrient-map";
import { classifyConcerns, type ClassifiedConcern } from "@/lib/diagnosis/auto-classify";
import { Textarea } from "@/components/ui/textarea";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export default function DiagnosisPage() {
  const [gender, setGender] = useState<Gender>("male");
  const [age, setAge] = useState<number>(35);
  const [lifestyle, setLifestyle] = useState<LifestyleInput>({
    eatingOutFrequency: "sometimes",
    sleepHours: "6to7",
    exerciseFrequency: "weekly",
    alcoholFrequency: "weekly",
    smoking: false,
  });
  const [concernText, setConcernText] = useState<string>("");
  const [classified, setClassified] = useState<ClassifiedConcern[]>([]);
  const [concerns, setConcerns] = useState<ConcernId[]>([]);
  const [classifyError, setClassifyError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const onToggleConcern = (id: ConcernId) => {
    setConcerns((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  const onClassify = () => {
    setClassifyError(null);
    if (concernText.trim().length < 4) {
      setClassifyError("気になることを少しだけ詳しく書いてください（例: 最近髪のボリュームが気になる）");
      return;
    }
    const found = classifyConcerns(concernText);
    setClassified(found);
    if (found.length === 0) {
      setClassifyError("該当する悩みカテゴリが見つかりませんでした。下の一覧から直接選択してください。");
    }
    setConcerns(found.map((f) => f.concern));
  };

  const onSubmit = () => {
    if (concerns.length === 0) return;
    const input: DiagnosisInput = { gender, age, lifestyle, concerns };
    setResult(diagnose(input, PRODUCTS));
  };

  if (result) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-12">
        <h1 className="mb-6 text-3xl font-bold">あなたの診断結果</h1>
        <Card>
          <CardHeader>
            <CardTitle>不足しがちな栄養素 TOP6</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.recommendedNutrients.map((n, i) => (
              <div key={n.nutrient} className="rounded-lg border p-4">
                <div className="mb-1 flex items-center gap-2">
                  <Badge variant="secondary">#{i + 1}</Badge>
                  <span className="font-semibold">{n.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">スコア {n.score}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {NUTRIENTS[n.nutrient].shortDescription}
                </p>
                <ul className="mt-2 list-disc pl-5 text-xs text-muted-foreground">
                  {n.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>

        {result.recommendedProducts.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>あなたへのおすすめサプリ組合せ</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {result.recommendedProducts.map((rp, i) => (
                <ProductCard
                  key={rp.product.id}
                  product={rp.product}
                  matchedNutrients={rp.matchedNutrients}
                  rank={i + 1}
                />
              ))}
            </CardContent>
          </Card>
        )}

        <p className="mt-6 text-xs text-muted-foreground">
          ※ 本診断結果は厚生労働省「日本人の食事摂取基準」等の公開データに基づく一般的な情報提供であり、
          特定の効能効果を保証するものではありません。気になる症状がある場合は医療機関にご相談ください。
        </p>
        <div className="mt-6">
          <Button variant="outline" onClick={() => setResult(null)}>
            もう一度診断する
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">栄養診断</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        基本情報と生活習慣、気になる悩みを教えてください。
      </p>

      <Card>
        <CardHeader>
          <CardTitle>1. 基本情報</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-3 block">性別</Label>
            <RadioGroup
              value={gender}
              onValueChange={(v) => setGender(v as Gender)}
              className="flex gap-6"
            >
              {[
                { v: "male", l: "男性" },
                { v: "female", l: "女性" },
                { v: "other", l: "回答しない" },
              ].map((o) => (
                <div key={o.v} className="flex items-center gap-2">
                  <RadioGroupItem id={`gender-${o.v}`} value={o.v} />
                  <Label htmlFor={`gender-${o.v}`} className="font-normal">
                    {o.l}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div>
            <Label htmlFor="age" className="mb-2 block">
              年齢
            </Label>
            <Input
              id="age"
              type="number"
              min={18}
              max={99}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="max-w-[120px]"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>2. 生活習慣</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioRow
            label="外食・中食の頻度"
            value={lifestyle.eatingOutFrequency}
            options={[
              { v: "rare", l: "ほぼなし" },
              { v: "sometimes", l: "週1〜2" },
              { v: "often", l: "週3〜5" },
              { v: "daily", l: "ほぼ毎日" },
            ]}
            onChange={(v) =>
              setLifestyle({ ...lifestyle, eatingOutFrequency: v as LifestyleInput["eatingOutFrequency"] })
            }
          />
          <RadioRow
            label="平均睡眠時間"
            value={lifestyle.sleepHours}
            options={[
              { v: "lt5", l: "5h未満" },
              { v: "5to6", l: "5〜6h" },
              { v: "6to7", l: "6〜7h" },
              { v: "7to8", l: "7〜8h" },
              { v: "gte8", l: "8h以上" },
            ]}
            onChange={(v) =>
              setLifestyle({ ...lifestyle, sleepHours: v as LifestyleInput["sleepHours"] })
            }
          />
          <RadioRow
            label="運動の頻度"
            value={lifestyle.exerciseFrequency}
            options={[
              { v: "none", l: "ほぼしない" },
              { v: "weekly", l: "週1〜2" },
              { v: "few", l: "週3〜5" },
              { v: "daily", l: "ほぼ毎日" },
            ]}
            onChange={(v) =>
              setLifestyle({ ...lifestyle, exerciseFrequency: v as LifestyleInput["exerciseFrequency"] })
            }
          />
          <RadioRow
            label="お酒の頻度"
            value={lifestyle.alcoholFrequency}
            options={[
              { v: "none", l: "飲まない" },
              { v: "weekly", l: "週1〜2" },
              { v: "few", l: "週3〜5" },
              { v: "daily", l: "ほぼ毎日" },
            ]}
            onChange={(v) =>
              setLifestyle({ ...lifestyle, alcoholFrequency: v as LifestyleInput["alcoholFrequency"] })
            }
          />
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>3. 気になることを書いてみてください</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label htmlFor="concern-text" className="mb-2 block">
              ご自身の言葉でOKです（複数あればまとめて）
            </Label>
            <Textarea
              id="concern-text"
              value={concernText}
              onChange={(e) => setConcernText(e.target.value)}
              placeholder="例: 最近残業続きで肌の調子が悪い。会食も多くて翌日のだるさも気になる。"
              rows={4}
            />
            <div className="mt-3 flex items-center gap-3">
              <Button type="button" onClick={onClassify}>
                文章から自動で振り分ける
              </Button>
              {classified.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  {classified.length} 件のカテゴリを推定しました（下で確認・調整できます）
                </span>
              )}
            </div>
            {classifyError && (
              <p className="mt-2 text-xs text-destructive">{classifyError}</p>
            )}
          </div>

          <div>
            <p className="mb-3 text-sm font-medium">推定された悩みカテゴリ（チェックを編集できます・最大5つ）</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(Object.keys(CONCERN_LABELS) as ConcernId[]).map((id) => {
                const checked = concerns.includes(id);
                const disabled = !checked && concerns.length >= 5;
                const matchInfo = classified.find((c) => c.concern === id);
                return (
                  <label
                    key={id}
                    className={`flex cursor-pointer flex-col gap-1 rounded-lg border p-3 ${
                      disabled ? "opacity-50" : ""
                    } ${checked ? "border-primary bg-primary/5" : ""}`}
                  >
                    <span className="flex items-center gap-3">
                      <Checkbox
                        checked={checked}
                        disabled={disabled}
                        onCheckedChange={() => onToggleConcern(id)}
                      />
                      <span className="text-sm">{CONCERN_LABELS[id]}</span>
                      {matchInfo && (
                        <Badge variant="secondary" className="ml-auto">
                          自動検出
                        </Badge>
                      )}
                    </span>
                    {matchInfo && matchInfo.matchedKeywords.length > 0 && (
                      <span className="ml-7 text-xs text-muted-foreground">
                        マッチ: {matchInfo.matchedKeywords.slice(0, 3).join(" / ")}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 flex justify-center">
        <Button size="lg" onClick={onSubmit} disabled={concerns.length === 0}>
          診断結果を見る
        </Button>
      </div>
    </main>
  );
}

function RadioRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { v: T; l: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <Label className="mb-3 block">{label}</Label>
      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as T)}
        className="flex flex-wrap gap-x-6 gap-y-2"
      >
        {options.map((o) => (
          <div key={o.v} className="flex items-center gap-2">
            <RadioGroupItem id={`${label}-${o.v}`} value={o.v} />
            <Label htmlFor={`${label}-${o.v}`} className="font-normal">
              {o.l}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
