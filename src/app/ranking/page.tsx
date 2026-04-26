"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/products";
import type { Product } from "@/lib/diagnosis/types";

type SortKey = "popular" | "price_asc" | "price_desc" | "review_desc";
type CountryFilter = "all" | "domestic" | "overseas";
type AspFilter = "all" | Product["asp"];

const ASP_OPTIONS: { v: AspFilter; l: string }[] = [
  { v: "all", l: "すべて" },
  { v: "rakuten", l: "楽天" },
  { v: "amazon", l: "Amazon" },
  { v: "iherb", l: "iHerb" },
  { v: "a8", l: "A8" },
  { v: "moshimo", l: "もしも" },
  { v: "valuecommerce", l: "バリュコマ" },
  { v: "direct", l: "公式" },
];

export default function RankingPage() {
  const [sort, setSort] = useState<SortKey>("popular");
  const [country, setCountry] = useState<CountryFilter>("all");
  const [asp, setAsp] = useState<AspFilter>("all");

  const items = useMemo(() => {
    let list = [...PRODUCTS];
    if (country !== "all") list = list.filter((p) => p.country === country);
    if (asp !== "all") list = list.filter((p) => p.asp === asp);
    list.sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "review_desc":
          return b.reviewCount - a.reviewCount;
        case "popular":
        default:
          // 既定 = 口コミ件数 × 重み + 価格の手頃さ
          return b.reviewCount - a.reviewCount;
      }
    });
    return list;
  }, [sort, country, asp]);

  const reset = () => {
    setSort("popular");
    setCountry("all");
    setAsp("all");
  };

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">サプリ人気ランキング</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        国内外のサプリを、口コミ件数・価格・販売元（ASP）で絞り込んで比較できます。
      </p>

      <div className="mb-6 grid gap-4 rounded-xl border p-4 sm:grid-cols-4">
        <div>
          <Label className="mb-2 block text-xs">並び順</Label>
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">人気順</SelectItem>
              <SelectItem value="review_desc">口コミ件数の多い順</SelectItem>
              <SelectItem value="price_asc">価格の安い順</SelectItem>
              <SelectItem value="price_desc">価格の高い順</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="mb-2 block text-xs">原産</Label>
          <Select value={country} onValueChange={(v) => setCountry(v as CountryFilter)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">すべて</SelectItem>
              <SelectItem value="domestic">国産</SelectItem>
              <SelectItem value="overseas">海外産</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="mb-2 block text-xs">販売元 (ASP)</Label>
          <Select value={asp} onValueChange={(v) => setAsp(v as AspFilter)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ASP_OPTIONS.map((o) => (
                <SelectItem key={o.v} value={o.v}>
                  {o.l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end">
          <Button variant="outline" onClick={reset} className="w-full">
            リセット
          </Button>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        {items.length} 件 / 全 {PRODUCTS.length} 件
      </p>

      {items.length === 0 ? (
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          条件に合う商品がありません
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} rank={i + 1} />
          ))}
        </div>
      )}
    </main>
  );
}
