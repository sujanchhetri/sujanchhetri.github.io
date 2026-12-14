"""Fetch live GitHub stats for the portfolio and write data/stats.json.

Run nightly by .github/workflows/stats.yml. Needs GITHUB_TOKEN and USERNAME.
"""
import json, os, urllib.request
from collections import Counter
from datetime import datetime, timezone

QUERY = """
query($login: String!, $cursor: String) {
  user(login: $login) {
    repositories(first: 100, after: $cursor, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes { stargazerCount languages(first: 10, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name color } } } }
    }
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
  }
}"""

def gql(variables):
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=json.dumps({"query": QUERY, "variables": variables}).encode(),
        headers={"Authorization": f"bearer {os.environ['GITHUB_TOKEN']}", "Content-Type": "application/json"},
    )
    body = json.load(urllib.request.urlopen(req))
    if "errors" in body:
        raise SystemExit(body["errors"])
    return body["data"]["user"]

def main():
    login, cursor = os.environ["USERNAME"], None
    stars, langs, colours, repos, cal = 0, Counter(), {}, 0, None
    while True:
        user = gql({"login": login, "cursor": cursor})
        r = user["repositories"]
        repos = r["totalCount"]
        cal = cal or user["contributionsCollection"]["contributionCalendar"]
        for node in r["nodes"]:
            stars += node["stargazerCount"]
            for e in node["languages"]["edges"]:
                langs[e["node"]["name"]] += e["size"]
                colours[e["node"]["name"]] = e["node"]["color"] or "#8b949e"
        if not r["pageInfo"]["hasNextPage"]:
            break
        cursor = r["pageInfo"]["endCursor"]

    total_bytes = sum(langs.values()) or 1
    weeks = [{"week": w["contributionDays"][0]["date"],
              "count": sum(d["contributionCount"] for d in w["contributionDays"])} for w in cal["weeks"]]
    data = {
        "updated": datetime.now(timezone.utc).isoformat(timespec="minutes"),
        "repos": repos,
        "stars": stars,
        "contributions": cal["totalContributions"],
        "weeks": weeks,
        "languages": [{"name": n, "color": colours[n], "pct": round(b / total_bytes * 100, 1)}
                      for n, b in langs.most_common(8)],
    }
    os.makedirs("data", exist_ok=True)
    with open("data/stats.json", "w") as f:
        json.dump(data, f, indent=1)
    print(f"{repos} repos, {stars} stars, {data['contributions']} contributions")

if __name__ == "__main__":
    main()
