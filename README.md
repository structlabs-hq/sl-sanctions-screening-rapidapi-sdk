# Global Sanctions Screening API — Client SDK & Examples

Client-only examples for the **Global Sanctions Screening API** on RapidAPI.

- Hub page: https://rapidapi.com/MohitTripathi/api/global-sanctions-screening-api
- Host: `global-sanctions-screening-api.p.rapidapi.com`
- Rules version: `sanctions-2026.11`
- Sources: OFAC SDN, UK OFSI Consolidated List, EU Consolidated Financial Sanctions List

This repository contains request examples only. It does not include the API implementation.

## Authentication

RapidAPI terminates auth and proxies to the origin. Send both headers:

| Header | Value |
|---|---|
| `X-RapidAPI-Key` | your RapidAPI application key |
| `X-RapidAPI-Host` | `global-sanctions-screening-api.p.rapidapi.com` |

```bash
export RAPIDAPI_KEY="YOUR_RAPIDAPI_KEY"   # placeholder, never commit a real key
export RAPIDAPI_HOST="global-sanctions-screening-api.p.rapidapi.com"
```

The origin also requires its gateway secret, but RapidAPI injects that for you. Do not send that origin secret from a client.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/v1/screen` | Screen one name |
| POST | `/v1/screen/batch` | Screen up to 10 names in detail mode or 50 in count mode |
| GET | `/v1/lists` | Snapshot metadata, counts, source licences |
| GET | `/v1/lists/{list}` | One source list (`ofac`, `ofsi`, `eu`) |
| GET | `/v1/entities/{list}/{uid}` | One entity record |

## Verified response (rules sanctions-2026.11)

`POST /v1/screen` with `{"name":"Viktor Vekselberg","threshold":85,"limit":2}` (trimmed):

```json
{
  "query": {"name": "Viktor Vekselberg", "normalized": "VIKTOR VEKSELBERG"},
  "matches": [
    {
      "list": "ofsi",
      "uid": "RUS0867",
      "name": "Viktor Feliksovich VEKSELBERG",
      "match_type": "strong",
      "score": 93,
      "entity_type": "individual"
    }
  ],
  "match_count": 7,
  "screened_against": {
    "entities": 32390,
    "built_at_utc": "2026-11-28T22:30:16Z",
    "index_version": "2026-11-27T1123Z-079e600f"
  },
  "rules_version": "sanctions-2026.11",
  "disclaimer": "Candidate matches only. Not a legal determination; disposition is the customer's."
}
```

`match_count` is the pre-limit total. `screened_against` proves which snapshot produced the answer.

## Freshness

`/v1/lists` returns `built_at_utc`, `age_hours`, `stale`, totals and `sources[]` with `fetched_at_utc`, `rows`, `license` and `attribution`. A snapshot older than 48 hours returns `503 STALE_FEED`; screening and entity routes never serve old data.

## Notes

- Candidate matches only, not a legal determination.
- Non-Latin aliases are indexed but not scored in v1.
- No login wall and no stored query data.
- Batch detail is capped at 10 names; count mode accepts up to 50 with no entity fetch.

## Files

- `curl/examples.sh` — shell examples
- `python/sdk_example.py` — Python `requests` examples
- `node/sdk_example.mjs` — Node 18+ examples
- `n8n/workflow.json` — importable n8n workflow
