/** The key is public by design: on this table it can only add rows. Rules: supabase/migrations/portfolio_visits.sql */
const TABLE = "https://peituvlzeztrluzozsyh.supabase.co/rest/v1/portfolio_visits";
const KEY = "sb_publishable_ZmMkgFEdg2hDmqPDH-EcFA_RJf5nauS";

const EVENTS = ["view", "resume", "email", "linkedin"];
const TEXT = ["path", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|python|curl/i;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Saves one visit event. Only the live site saves, so previews and local runs never count. */
export async function POST(request: Request) {
  const agent = request.headers.get("user-agent") ?? "";
  const skip = new Response(null, { status: 204 });
  if (request.headers.get("origin") !== new URL(request.url).origin || BOT.test(agent)) return skip;

  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) return new Response(null, { status: 400 });
  const sent = body as Record<string, unknown>;
  if (!EVENTS.includes(String(sent.event)) || !UUID.test(String(sent.visit))) {
    return new Response(null, { status: 400 });
  }

  const row: Record<string, string | null> = {
    event: String(sent.event),
    visit: String(sent.visit),
    country: request.headers.get("x-vercel-ip-country"),
    device: /mobi|android/i.test(agent) ? "phone" : "computer",
  };
  for (const name of TEXT) {
    const value = sent[name];
    row[name] = typeof value === "string" && value ? value.slice(0, 200) : null;
  }

  if (process.env.VERCEL_ENV !== "production") return skip;
  const saved = await fetch(TABLE, {
    method: "POST",
    headers: { apikey: KEY, "content-type": "application/json", prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (!saved.ok) console.error("Visit not saved", saved.status, await saved.text());
  return skip;
}
