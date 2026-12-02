// uber-connect: links a driver's Uber account to their ledger account.
//   POST (from the app, signed in)  -> returns the Uber sign-in URL
//   GET  ?code=..&state=..  (Uber redirects here after the driver approves) -> saves tokens, sends the driver back to the app
// Deploy with --no-verify-jwt, because Uber's redirect carries no app login. The POST checks the login itself.
import { admin, callerId, cors, env, json, redirectUri, saveTokens, SCOPES, UBER_AUTH, uberToken } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const db = admin();
  const appUrl = env("APP_URL"); // where to send the driver back, e.g. https://yourname.github.io/driver-ledger/

  if (req.method === "POST") {
    const userId = await callerId(req);
    if (!userId) return json({ error: "Sign in first" }, 401);
    const state = crypto.randomUUID();
    // clear old unfinished attempts, then remember this one
    await db.from("uber_oauth_states").delete().lt("created_at", new Date(Date.now() - 3600e3).toISOString());
    const { error } = await db.from("uber_oauth_states").insert({ state, user_id: userId });
    if (error) return json({ error: error.message }, 500);
    const url = new URL(UBER_AUTH);
    url.searchParams.set("client_id", env("UBER_CLIENT_ID"));
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", SCOPES);
    url.searchParams.set("redirect_uri", redirectUri());
    url.searchParams.set("state", state);
    return json({ url: url.toString() });
  }

  // GET: Uber's redirect back
  const q = new URL(req.url).searchParams;
  const back = (status: string, reason?: string) => {
    const u = new URL(appUrl);
    u.searchParams.set("uber", status);
    if (reason) u.searchParams.set("reason", reason.slice(0, 120));
    return Response.redirect(u.toString(), 302);
  };
  if (q.get("error")) return back("error", q.get("error") ?? "denied");
  const code = q.get("code"), state = q.get("state");
  if (!code || !state) return back("error", "missing code");

  const { data: st } = await db.from("uber_oauth_states").select("user_id, created_at").eq("state", state).maybeSingle();
  await db.from("uber_oauth_states").delete().eq("state", state);
  if (!st || Date.now() - new Date(st.created_at).getTime() > 15 * 60e3) return back("error", "link expired, try again");

  try {
    const tok = await uberToken({ grant_type: "authorization_code", redirect_uri: redirectUri(), code });
    await saveTokens(db, st.user_id, tok);
    await db.from("uber_status").upsert({ user_id: st.user_id, connected: true, last_error: null, updated_at: new Date().toISOString() });
    return back("connected");
  } catch (e) {
    await db.from("uber_status").upsert({ user_id: st.user_id, connected: false, last_error: String(e).slice(0, 300), updated_at: new Date().toISOString() });
    return back("error", "token exchange failed");
  }
});
