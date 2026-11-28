"""Client example: Global Sanctions Screening API (RapidAPI).

Dependency: requests (pip install requests)
Set RAPIDAPI_KEY in the environment. Never commit a real key.
"""

import os
import sys

import requests

HOST = os.environ.get(
    "RAPIDAPI_HOST", "global-sanctions-screening-api.p.rapidapi.com"
)
BASE = f"https://{HOST}"
KEY = os.environ.get("RAPIDAPI_KEY")

if not KEY:
    sys.exit("set RAPIDAPI_KEY to your RapidAPI application key")

session = requests.Session()
session.headers.update({"X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST})


def get(path):
    r = session.get(f"{BASE}{path}", timeout=30)
    r.raise_for_status()
    return r.json()


def post(path, payload):
    r = session.post(f"{BASE}{path}", json=payload, timeout=60)
    r.raise_for_status()
    return r.json()


def main():
    snapshot = get("/v1/lists")
    print(
        "snapshot:",
        snapshot["built_at_utc"],
        "entities:",
        snapshot["totals"]["entities"],
        "stale:",
        snapshot["stale"],
    )

    hit = post(
        "/v1/screen",
        {"name": "Viktor Vekselberg", "threshold": 85, "limit": 2},
    )
    top = hit["matches"][0]
    print("matches:", hit["match_count"], "top:", top["name"], top["score"])

    batch = post(
        "/v1/screen/batch",
        {
            "items": [
                {"id": "a", "name": "Viktor Vekselberg"},
                {"id": "b", "name": "Ivan Petrov"},
            ],
            "profile": "detail",
            "options": {"max_matches": 2},
        },
    )
    for row in batch["results"]:
        score = row["top"]["score"] if row["top"] else None
        print(row["id"], "matches:", row["match_count"], "top:", score)

    entity = get("/v1/entities/ofsi/RUS0867")
    print("entity:", entity["name"], "type:", entity["entity_type"])


if __name__ == "__main__":
    main()
