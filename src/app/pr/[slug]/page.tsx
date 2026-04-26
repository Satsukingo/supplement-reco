import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS } from "@/data/products";
import { PR_FEATURES, getPrFeatureBySlug } from "@/data/pr-features";

export function generateStaticParams() {
  return PR_FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = getPrFeatureBySlug(slug);
  if (!f) return {};
  return { title: f.title, description: f.description };
}

export default async function PrPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = getPrFeatureBySlug(slug);
  if (!feature) notFound();

  const items = feature.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p))
    .sort((a, b) => b.affiliateRate - a.affiliateRate);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="mb-3 flex items-center gap-2">
        <Badge>PR</Badge>
        <span className="text-xs text-muted-foreground">
          本ページは広告（アフィリエイト）を含みます
        </span>
      </div>
      <h1 className="mb-3 text-3xl font-bold">{feature.title}</h1>
      <p className="mb-8 text-muted-foreground">{feature.description}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} rank={i + 1} />
        ))}
      </div>

      <p className="mt-12 text-xs text-muted-foreground">
        ※ 当ページは広告（アフィリエイトプログラム）を含み、商品リンクから購入があった場合、
        運営者が成果報酬を受け取ることがあります。商品の効能効果を保証するものではありません。
        ※ 表示価格は変動する場合があります。最新情報は各販売サイトでご確認ください。
      </p>
    </main>
  );
}
