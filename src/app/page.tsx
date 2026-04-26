import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-6 py-20 text-center">
        <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
          25歳以上の社会人のための栄養診断
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          あなたに足りない栄養素を、<br />
          3分で見える化。
        </h1>
        <p className="text-lg text-muted-foreground">
          性別・年齢・生活習慣・体の悩みを答えるだけ。
          <br />
          公式データベースに基づいて、あなたに不足しがちな栄養素と
          最適なサプリの組合せを提案します。
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/diagnosis">無料で診断を始める</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/ranking">人気サプリランキング</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-6 px-6 pb-20 sm:grid-cols-3">
        {[
          {
            title: "公式データベース準拠",
            body: "厚生労働省「日本人の食事摂取基準」をベースにした年齢・性別別の判定。",
          },
          {
            title: "悩み別レコメンド",
            body: "薄毛・肌荒れ・スタイル維持・会食疲れなど、ピンポイントの悩みに対応。",
          },
          {
            title: "口コミ件数で並ぶ",
            body: "Amazon・楽天・@cosme等の口コミ件数を集計し、人気順で表示。",
          },
        ].map((f) => (
          <div key={f.title} className="rounded-xl border p-6">
            <h3 className="mb-2 font-semibold">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
