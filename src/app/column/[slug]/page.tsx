import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COLUMNS, getColumnBySlug } from "@/data/columns";

export function generateStaticParams() {
  return COLUMNS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getColumnBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.title} | コラム`,
    description: c.lead,
    openGraph: { title: c.title, description: c.lead, type: "article" },
  };
}

/** 暫定の超軽量マークダウン→HTML変換（## と段落のみ）。 */
function renderBody(body: string): React.ReactNode {
  const blocks = body.split(/\n{2,}/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-8 mb-3 text-xl font-bold">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (/^- /m.test(trimmed)) {
      const items = trimmed.split("\n").map((l) => l.replace(/^- /, ""));
      return (
        <ul key={i} className="my-3 list-disc space-y-1 pl-6 text-sm">
          {items.map((it, j) => (
            <li key={j}>{it}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="my-3 leading-relaxed">
        {trimmed}
      </p>
    );
  });
}

export default async function ColumnPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getColumnBySlug(slug);
  if (!c) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-12">
      <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Badge variant="outline">{c.category}</Badge>
        <time dateTime={c.publishedAt}>{c.publishedAt}</time>
      </div>
      <h1 className="mb-3 text-3xl font-bold leading-tight">{c.title}</h1>
      <p className="mb-8 text-muted-foreground">{c.lead}</p>
      <article className="text-base">{renderBody(c.body)}</article>

      <div className="mt-12 rounded-xl border p-6 text-center">
        <p className="mb-4 font-semibold">あなたに必要な栄養素を診断してみませんか？</p>
        <Button asChild>
          <Link href="/diagnosis">診断を始める（無料・3分）</Link>
        </Button>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        ※ 本コラムは厚生労働省「日本人の食事摂取基準」等の公開データに基づく一般的な情報提供であり、
        特定の効能効果を保証するものではありません。気になる症状がある場合は医療機関にご相談ください。
      </p>
    </main>
  );
}
