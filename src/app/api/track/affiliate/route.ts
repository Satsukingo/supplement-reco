import { NextResponse, type NextRequest } from "next/server";
import { PRODUCTS } from "@/data/products";

/**
 * アフィリエイトクリックを計測してから ASP のリンクへ302リダイレクト。
 * 暫定: ログは console.log。Phase 2 で Supabase の affiliate_clicks テーブルへ書き込む。
 */
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "missing id" }, { status: 400 });
  }
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) {
    return NextResponse.json({ error: "product not found" }, { status: 404 });
  }

  const referer = req.headers.get("referer") ?? "";
  const ua = req.headers.get("user-agent") ?? "";
  const utmSource = req.nextUrl.searchParams.get("utm_source") ?? "";

  console.log(
    JSON.stringify({
      type: "affiliate_click",
      productId: product.id,
      asp: product.asp,
      affiliateRate: product.affiliateRate,
      referer,
      ua,
      utmSource,
      ts: new Date().toISOString(),
    }),
  );

  return NextResponse.redirect(product.affiliateUrl, { status: 302 });
}
