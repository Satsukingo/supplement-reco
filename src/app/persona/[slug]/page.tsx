import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS } from "@/data/products";
import { PERSONAS, getPersonaBySlug } from "@/data/personas";
import { NUTRIENTS } from "@/lib/diagnosis/nutrient-map";

export function generateStaticParams() {
  return PERSONAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const persona = getPersonaBySlug(slug);
  if (!persona) return {};
  return {
    title: persona.title,
    description: persona.metaDescription,
    openGraph: {
      title: persona.title,
      description: persona.metaDescription,
      type: "article",
    },
  };
}

export default async function PersonaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const persona = getPersonaBySlug(slug);
  if (!persona) notFound();

  const recommended = persona.recommendedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  const diagnosisHref = `/diagnosis?from=${persona.slug}`;

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-16 text-center">
          <span className="rounded-full border bg-background px-3 py-1 text-xs text-muted-foreground">
            {persona.hero.eyebrow}
          </span>
          <h1 className="whitespace-pre-line text-4xl font-bold tracking-tight sm:text-5xl">
            {persona.hero.heading}
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">{persona.hero.subheading}</p>
          <Button asChild size="lg">
            <Link href={diagnosisHref}>無料で診断を始める</Link>
          </Button>
        </div>
      </section>

      {/* Empathy */}
      <section className="mx-auto w-full max-w-3xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold">{persona.empathy.heading}</h2>
        <ul className="space-y-3">
          {persona.empathy.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 rounded-lg border p-4">
              <span aria-hidden className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Key nutrients */}
      <section className="mx-auto w-full max-w-3xl px-6 py-6">
        <h2 className="mb-4 text-2xl font-bold">注目したい栄養素</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {persona.keyNutrients.map((id) => (
            <Card key={id}>
              <CardContent className="p-5">
                <p className="font-semibold">{NUTRIENTS[id].name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {NUTRIENTS[id].shortDescription}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recommended products */}
      <section className="mx-auto w-full max-w-3xl px-6 py-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold">おすすめサプリの組合せ</h2>
          <Badge variant="outline">人気・口コミ件数順</Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {recommended.map((p, i) => (
            <ProductCard key={p.id} product={p} rank={i + 1} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-3xl px-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle>あなたに合う組合せを今すぐ診断</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              生活習慣や他の悩みも合わせてチェックすると、より精度の高いレコメンドが受けられます。
            </p>
            <Button asChild size="lg">
              <Link href={diagnosisHref}>診断を始める（無料・3分）</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-3xl px-6 py-6">
        <h2 className="mb-4 text-2xl font-bold">よくある質問</h2>
        <div className="space-y-3">
          {persona.faq.map((f) => (
            <details key={f.q} className="rounded-lg border p-4">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 py-12">
        <p className="text-xs text-muted-foreground">
          ※ 本ページの情報は厚生労働省「日本人の食事摂取基準」等の公開データに基づく一般的な情報提供であり、
          特定の効能効果を保証するものではありません。サプリメントは医薬品ではなく食品です。
          気になる症状がある場合は医療機関にご相談ください。
        </p>
      </section>
    </main>
  );
}
