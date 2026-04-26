import { env, isSupabaseConfigured } from "@/lib/env";

/**
 * Supabase クライアントの遅延初期化。
 * Phase 1 では Supabase は未接続でも動作する。
 * 将来 affiliate_clicks / diagnosis_sessions / review_aggregates / 自社口コミ を格納する。
 *
 * 実利用時に `npm i @supabase/supabase-js` を追加し、以下の dynamic import を有効化する。
 */

export type SupabaseClientLike = unknown;

let _client: SupabaseClientLike | null = null;

export async function getSupabase(): Promise<SupabaseClientLike | null> {
  if (!isSupabaseConfigured()) return null;
  if (_client) return _client;

  // 実装時:
  // const { createClient } = await import("@supabase/supabase-js");
  // _client = createClient(env.supabase.url!, env.supabase.anonKey!);
  // return _client;

  console.warn("[supabase] @supabase/supabase-js が未インストールです。`npm i @supabase/supabase-js` を実行してください。");
  return null;
}

/** スキーマ定義（将来 Supabase migrations へ）。 */
export const SCHEMA_SQL = `
create table if not exists diagnosis_sessions (
  id uuid primary key default gen_random_uuid(),
  gender text not null,
  age int not null,
  lifestyle jsonb not null,
  concerns text[] not null,
  recommended_nutrients jsonb not null,
  recommended_products jsonb not null,
  created_at timestamptz default now()
);

create table if not exists affiliate_clicks (
  id bigserial primary key,
  product_id text not null,
  asp text not null,
  affiliate_rate int,
  referer text,
  utm_source text,
  ua text,
  created_at timestamptz default now()
);

create table if not exists review_aggregates (
  product_id text not null,
  source text not null,
  review_count int not null default 0,
  avg_rating numeric(3,2),
  last_fetched_at timestamptz default now(),
  primary key (product_id, source)
);

create table if not exists user_reviews (
  id bigserial primary key,
  product_id text not null,
  rating int not null check (rating between 1 and 5),
  body text,
  display_name text,
  email text,
  status text not null default 'pending',
  created_at timestamptz default now()
);
`;
