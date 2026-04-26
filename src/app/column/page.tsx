import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COLUMNS } from "@/data/columns";

export const metadata = {
  title: "コラム一覧 | サプリ・栄養素レコメンド",
  description:
    "栄養素・美容・ライフスタイル・サプリの選び方など、健康的な毎日のヒントになるコラムをお届けします。",
};

export default function ColumnIndexPage() {
  const items = [...COLUMNS].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  );
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">コラム</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((c) => (
          <Link key={c.slug} href={`/column/${c.slug}`} className="block">
            <Card className="h-full transition-colors hover:bg-muted/40">
              <CardContent className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline">{c.category}</Badge>
                  <time dateTime={c.publishedAt}>{c.publishedAt}</time>
                </div>
                <h2 className="font-semibold leading-snug">{c.title}</h2>
                <p className="text-sm text-muted-foreground">{c.lead}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
