/**
 * 環境変数の型安全アクセス。
 * 値がない場合は undefined を返す（CMS/DB未接続フェーズでも開発を止めない）。
 */
export const env = {
  microcms: {
    serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
    apiKey: process.env.MICROCMS_API_KEY,
  },
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  },
} as const;

export function isMicroCmsConfigured() {
  return Boolean(env.microcms.serviceDomain && env.microcms.apiKey);
}

export function isSupabaseConfigured() {
  return Boolean(env.supabase.url && env.supabase.anonKey);
}
