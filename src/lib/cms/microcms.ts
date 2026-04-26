import { env, isMicroCmsConfigured } from "@/lib/env";

/**
 * microCMS への薄いフェッチラッパ。
 * Phase 1 では articles / personas を CMS 化する想定。
 * 未設定なら null を返し、呼び出し元で静的データ（src/data/*）にフォールバックする。
 */
type FetchOptions = {
  endpoint: string;
  query?: Record<string, string | number | undefined>;
  revalidate?: number;
};

export async function microcmsFetch<T>(opts: FetchOptions): Promise<T | null> {
  if (!isMicroCmsConfigured()) return null;

  const url = new URL(
    `https://${env.microcms.serviceDomain}.microcms.io/api/v1/${opts.endpoint}`,
  );
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined) url.searchParams.set(k, String(v));
  }

  const res = await fetch(url, {
    headers: { "X-MICROCMS-API-KEY": env.microcms.apiKey! },
    next: { revalidate: opts.revalidate ?? 300 },
  });
  if (!res.ok) {
    console.error(`[microcms] ${res.status}: ${url}`);
    return null;
  }
  return (await res.json()) as T;
}
