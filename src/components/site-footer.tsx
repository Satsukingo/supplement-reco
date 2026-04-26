import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-muted/20">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-10 sm:grid-cols-3">
        <div>
          <p className="font-semibold">サプリ診断</p>
          <p className="mt-1 text-xs text-muted-foreground">
            あなたに足りない栄養素を、3分で見える化。
          </p>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">サイト</p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>
              <Link href="/diagnosis" className="hover:text-foreground">
                診断
              </Link>
            </li>
            <li>
              <Link href="/ranking" className="hover:text-foreground">
                ランキング
              </Link>
            </li>
            <li>
              <Link href="/column" className="hover:text-foreground">
                コラム
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">ご利用にあたって</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            本サイトの情報は厚生労働省「日本人の食事摂取基準」等の公開データに基づく
            一般的な情報提供であり、特定の効能効果を保証するものではありません。
            気になる症状がある場合は医療機関にご相談ください。
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            ※ 本サイトは広告（アフィリエイトプログラム）を含みます。
          </p>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} サプリ診断
      </div>
    </footer>
  );
}
