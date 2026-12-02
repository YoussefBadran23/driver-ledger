// uber-sync: pulls the driver's trips and payments from the Uber Driver API into the entries table.
// Called by the app (signed in) when he taps "Pull my trips now". Safe to run again: rows are keyed by Uber's ids.
//
// Mapping (from Uber's docs for /v1/partners/payments and /v1/partners/trips):
//   payment.category == "fare"  -> one trip row: fare = breakdown.other + breakdown.toll, fee = |breakdown.service_fee|,
//                                  cash if cash_collected > 0; distance (miles) and duration (seconds) come from the trip.
//   any other category          -> one "uber" row with the signed amount (bonuses +, charges -).
// Check the first real sync against the Uber app's earnings screen; adjust mapPayment() if Egypt's numbers differ.
import { admin, callerId, cors, json, saveTokens, UBER_API, uberToken } from "../_shared/common.ts";
import type { SupabaseClient } from "jsr:@supabase/supabase-js@2";

const DAY = 86400;

type Trip = { trip_id: string; distance?: number | null; duration?: number | null; status?: string;
  pickup?: { timestamp?: number | null }; dropoff?: { timestamp?: number | null }; drop_off?: { timestamp?: number | null } };
type Payment = { payment_id: string; category: string; event_time: number; trip_id?: string | null; amount?: number;
  cash_collected?: number; breakdown?: { other?: number; toll?: number; service_fee?: number } };

async function getToken(db: SupabaseClient, userId: string): Promise<string> {
  const { data, error } = await db.from("uber_tokens").select("*").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Uber is not connected");
  if (new Date(data.expires_at).getTime() - Date.now() > 3600e3) return data.access_token;
  if (!data.refresh_token) throw new Error("Uber login expired, connect again");
  const tok = await uberToken({ grant_type: "refresh_token", refresh_token: data.refresh_token });
  await saveTokens(db, userId, tok, data.refresh_token);
  return tok.access_token;
}

async function uberGet<T>(token: string, path: string, params: Record<string, number>): Promise<T> {
  const u = new URL(UBER_API + path);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(u, { headers: { Authorization: `Bearer ${token}`, "Accept-Language": "en_US" } });
    if (res.status === 429) { await new Promise((r) => setTimeout(r, 2000 * (attempt + 1))); continue; }
    const text = await res.text();
    if (!res.ok) throw new Error(`Uber ${path} ${res.status}: ${text.slice(0, 200)}`);
    return JSON.parse(text);
  }
  throw new Error("Uber rate limit, try again in a minute");
}

/** Every page of a list endpoint for one time window. */
async function pages<T>(token: string, path: string, key: string, from: number, to: number): Promise<T[]> {
  const out: T[] = [];
  for (let offset = 0; ; offset += 50) {
    const r = await uberGet<Record<string, unknown>>(token, path, { from_time: from, to_time: to, limit: 50, offset });
    const items = (r[key] as T[]) ?? [];
    out.push(...items);
    if (!items.length || offset + 50 >= Number(r.count ?? 0)) break;
  }
  return out;
}

/** Work day in Cairo time: trips before `dayStart` o'clock count for the day before. */
function workDay(ms: number, dayStart: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date(ms - dayStart * 3600e3));
}
const r2 = (v: number) => Math.round(v * 100) / 100;

function mapPayment(p: Payment, trips: Map<string, Trip>, userId: string, dayStart: number) {
  if (p.category === "fare" && p.trip_id) {
    const tr = trips.get(p.trip_id);
    const b = p.breakdown ?? {};
    const fee = Math.abs(b.service_fee ?? 0);
    const gross = (b.other !== undefined || b.toll !== undefined) ? (b.other ?? 0) + (b.toll ?? 0) : (p.amount ?? 0) + fee;
    const cash = (p.cash_collected ?? 0) > 0;
    const fare = cash ? Math.max(gross, p.cash_collected ?? 0) : gross;
    const ts = ((tr?.pickup?.timestamp ?? p.event_time) || p.event_time) * 1000;
    return {
      id: "uber_" + p.trip_id, user_id: userId, day: workDay(ts, dayStart), ts, t: "trip",
      pay: cash ? "cash" : "card", fare: r2(fare), fee: r2(fee),
      km: tr?.distance != null ? Math.round(tr.distance * 1.609344 * 10) / 10 : null,
      mins: tr?.duration != null ? Math.round(tr.duration / 60) : null,
      tip: null, count: 1, cat: null, amt: null, source: "uber_api", uber_id: p.trip_id,
    };
  }
  const ts = p.event_time * 1000;
  return {
    id: "uber_pay_" + p.payment_id, user_id: userId, day: workDay(ts, dayStart), ts, t: "uber",
    pay: null, fare: null, fee: null, km: null, mins: null, tip: null, count: null,
    cat: p.category, amt: r2(p.amount ?? 0), source: "uber_api", uber_id: "pay_" + p.payment_id,
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const userId = await callerId(req);
  if (!userId) return json({ error: "Sign in first" }, 401);
  const db = admin();
  try {
    const token = await getToken(db, userId);
    const { data: st } = await db.from("uber_status").select("last_sync").eq("user_id", userId).maybeSingle();
    const { data: set } = await db.from("settings").select("data").eq("user_id", userId).maybeSingle();
    const dayStart = Number(set?.data?.dayStart ?? 4) || 0;

    const now = Math.floor(Date.now() / 1000);
    // first time: last 60 days; after that: from 2 days before the last sync (catches late adjustments)
    const start = st?.last_sync ? Math.floor(new Date(st.last_sync).getTime() / 1000) - 2 * DAY : now - 60 * DAY;

    // payments: Uber allows at most 10 days per request
    const payments: Payment[] = [];
    for (let from = start; from < now; from += 10 * DAY) {
      payments.push(...await pages<Payment>(token, "/v1/partners/payments", "payments", from, Math.min(from + 10 * DAY, now)));
    }
    // trips give distance, duration and pickup time
    const trips = new Map<string, Trip>();
    for (let from = start; from < now; from += 30 * DAY) {
      for (const t of await pages<Trip>(token, "/v1/partners/trips", "trips", from, Math.min(from + 30 * DAY, now))) trips.set(t.trip_id, t);
    }

    // one row per id (several payment events for one trip: keep the fare one, add up the rest as adjustments)
    const rows = new Map<string, ReturnType<typeof mapPayment>>();
    for (const p of payments) {
      const row = mapPayment(p, trips, userId, dayStart);
      const prev = rows.get(row.id);
      if (prev && prev.t === "trip" && row.t === "trip") { prev.fare = r2((prev.fare ?? 0) + (row.fare ?? 0)); prev.fee = r2((prev.fee ?? 0) + (row.fee ?? 0)); }
      else rows.set(row.id, row);
    }
    const list = [...rows.values()];

    let added = 0;
    for (let i = 0; i < list.length; i += 500) {
      const chunk = list.slice(i, i + 500);
      const { data: existing } = await db.from("entries").select("id").eq("user_id", userId).in("id", chunk.map((r) => r.id));
      added += chunk.length - (existing?.length ?? 0);
      const { error } = await db.from("entries").upsert(chunk, { onConflict: "id" });
      if (error) throw error;
    }

    await db.from("uber_status").upsert({ user_id: userId, connected: true, last_sync: new Date().toISOString(), last_error: null, updated_at: new Date().toISOString() });
    return json({ added, total: list.length, payments: payments.length, trips: trips.size });
  } catch (e) {
    const msg = String((e as Error)?.message ?? e).slice(0, 300);
    await db.from("uber_status").upsert({ user_id: userId, connected: !/not connected|expired/.test(msg), last_error: msg, updated_at: new Date().toISOString() });
    return json({ error: msg }, 500);
  }
});
