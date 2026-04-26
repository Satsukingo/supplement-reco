import Link from "next/link";

const NAV = [
  { href: "/diagnosis", label: "診断" },
  { href: "/ranking", label: "ランキング" },
  { href: "/column", label: "コラム" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-bold tracking-tight">
          サプリ診断
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
