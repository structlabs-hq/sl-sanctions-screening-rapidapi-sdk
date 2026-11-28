// Client example: Global Sanctions Screening API (RapidAPI).
// Node 18+ (global fetch). Run: RAPIDAPI_KEY=... node sdk_example.mjs

const HOST =
  process.env.RAPIDAPI_HOST ?? "global-sanctions-screening-api.p.rapidapi.com";
const BASE = `https://${HOST}`;
const KEY = process.env.RAPIDAPI_KEY;

if (!KEY) {
  console.error("set RAPIDAPI_KEY to your RapidAPI application key");
  process.exit(1);
}

const HEADERS = {
  "X-RapidAPI-Key": KEY,
  "X-RapidAPI-Host": HOST,
  "Content-Type": "application/json",
};

async function request(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { ...HEADERS, ...(init.headers ?? {}) },
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(
      `${res.status} ${body?.error?.code ?? "ERROR"}: ${body?.error?.message ?? ""}`,
    );
  }
  return body;
}

const get = (path) => request(path);
const post = (path, payload) =>
  request(path, { method: "POST", body: JSON.stringify(payload) });

const snapshot = await get("/v1/lists");
console.log(
  "snapshot:",
  snapshot.built_at_utc,
  "entities:",
  snapshot.totals.entities,
  "stale:",
  snapshot.stale,
);

const hit = await post("/v1/screen", {
  name: "Viktor Vekselberg",
  threshold: 85,
  limit: 2,
});
console.log("matches:", hit.match_count, "| top:", hit.matches[0].name, hit.matches[0].score);

const batch = await post("/v1/screen/batch", {
  items: [
    { id: "a", name: "Viktor Vekselberg" },
    { id: "b", name: "Ivan Petrov" },
  ],
  profile: "detail",
  options: { max_matches: 2 },
});
for (const row of batch.results) {
  console.log(row.id, "matches:", row.match_count, "| top:", row.top?.score ?? null);
}

const entity = await get("/v1/entities/ofsi/RUS0867");
console.log("entity:", entity.name, "| type:", entity.entity_type);
