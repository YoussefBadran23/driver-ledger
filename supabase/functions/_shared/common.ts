// Shared helpers for the Uber server functions.
import { createClient, SupabaseClient } from "jsr:@supabase/supabase-js@2";

export const env = (k: string): string => {
  const v = Deno.env.get(k);
  if (!v) throw new Error(`Missing secret ${k}`);
  return v;
};

export const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

/** Service-role client: bypasses Row Level Security. Only used on the server. */
export const admin = (): SupabaseClient =>
  createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });

/** The signed-in app user who called this function, or null. */
export async function callerId(req: Request): Promise<string | null> {
  const auth = req.headers.get("Authorization");
  if (!auth) return null;
  const c = createClient(env("SUPABASE_URL"), env("SUPABASE_ANON_KEY"), {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false },
  });
  const { data, error } = await c.auth.getUser();
  return error || !data.user ? null : data.user.id;
}

export const UBER_AUTH = "https://auth.uber.com/oauth/v2/authorize";
export const UBER_TOKEN = "https://auth.uber.com/oauth/v2/token";
export const UBER_API = "https://api.uber.com";
export const SCOPES = "partner.trips partner.payments";
export const redirectUri = () => `${env("SUPABASE_URL")}/functions/v1/uber-connect`;

type TokenResponse = { access_token: string; refresh_token?: string; expires_in?: number; scope?: string };

/** POST to Uber's token endpoint (multipart form, as in Uber's docs). */
export async function uberToken(fields: Record<string, string>): Promise<TokenResponse> {
  const form = new FormData();
  form.set("client_id", env("UBER_CLIENT_ID"));
  form.set("client_secret", env("UBER_CLIENT_SECRET"));
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  const res = await fetch(UBER_TOKEN, { method: "POST", body: form });
  const text = await res.text();
  if (!res.ok) throw new Error(`Uber token error ${res.status}: ${text.slice(0, 200)}`);
  return JSON.parse(text);
}

export async function saveTokens(db: SupabaseClient, userId: string, tok: TokenResponse, oldRefresh?: string | null) {
  const expires = new Date(Date.now() + (tok.expires_in ?? 2592000) * 1000).toISOString();
  const { error } = await db.from("uber_tokens").upsert({
    user_id: userId,
    access_token: tok.access_token,
    refresh_token: tok.refresh_token ?? oldRefresh ?? null, // Uber may or may not rotate the refresh token
    expires_at: expires,
    scope: tok.scope ?? null,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}
