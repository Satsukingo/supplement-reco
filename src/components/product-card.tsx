import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NUTRIENTS } from "@/lib/diagnosis/nutrient-map";
import type { NutrientId, Product } from "@/lib/diagnosis/types";

type Props = {
  product: Product;
  matchedNutrients?: NutrientId[];
  rank?: number;
};

const ASP_LABEL: Record<Product["asp"], string> = {
  a8: "A8",
  moshimo: "もしも",
  valuecommerce: "バリュコマ",
  rakuten: "楽天",
  amazon: "Amazon",
  iherb: "iHerb",
  direct: "公式",
};

export function ProductCard({ product, matchedNutrients, rank }: Props) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-5">
        <div className="flex items-start gap-3">
          {rank !== undefined && (
            <Badge variant="secondary" className="shrink-0">
              #{rank}
            </Badge>
          )}
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{product.brand}</p>
            <p className="font-semibold leading-tight">{product.name}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          <Badge variant="outline">
            {product.country === "domestic" ? "国産" : "海外産"}
          </Badge>
          <Badge variant="outline">{ASP_LABEL[product.asp]}</Badge>
          <Badge variant="outline">口コミ {product.reviewCount.toLocaleString()}</Badge>
        </div>

        {matchedNutrients && matchedNutrients.length > 0 && (
          <div>
            <p className="mb-1 text-xs text-muted-foreground">この商品で補える栄養素</p>
            <div className="flex flex-wrap gap-1">
              {matchedNutrients.map((n) => (
                <Badge key={n} className="bg-primary/10 text-primary" variant="secondary">
                  {NUTRIENTS[n].name}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="font-semibold">¥{product.price.toLocaleString()}〜</span>
          <Button asChild size="sm">
            <Link
              href={`/api/track/affiliate?id=${encodeURIComponent(product.id)}`}
              prefetch={false}
              target="_blank"
              rel="nofollow sponsored noopener"
            >
              詳細を見る
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
