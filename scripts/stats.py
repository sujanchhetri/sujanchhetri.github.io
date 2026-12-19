"""Fetch live GitHub stats for the portfolio and write data/stats.json.

Run nightly by .github/workflows/stats.yml. Needs GITHUB_TOKEN and USERNAME.
"""
import json, os, re, urllib.request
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

PROJECTS_QUERY = """
query($login: String!) {
  user(login: $login) {
    pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { ...R } } }
    repositories(first: 30, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false,
                 orderBy: {field: PUSHED_AT, direction: DESC}) { nodes { ...R } }
  }
}
fragment R on Repository {
  name description url homepageUrl stargazerCount pushedAt
  primaryLanguage { name color }
}"""

SKIP = {"sujanchhetri", "sujanchhetri.github.io"}   # the profile and this site
SITE = "https://sujan.najusdigital.com/"            # custom domain of the GitHub Pages sites

def on_site(url):
    """GitHub Pages addresses now live under the custom domain."""
    return re.sub(r"^https://sujanchhetri\.github\.io/", SITE, url or "", flags=re.I)

# The sysadmin site series, in release order. Empty repos show as "coming soon".
SERIES = ["site-status", "sysadmin-toolkit", "outage-timeline",
          "self-hosting-atlas", "linux-command-trainer", "ports-protocols-explorer"]

def series(login):
    fields = "name description url homepageUrl isEmpty pushedAt primaryLanguage { name color }"
    body = "".join(f'r{i}: repository(owner: $login, name: "{n}") {{ {fields} }}\n' for i, n in enumerate(SERIES))
    q = "query($login: String!) {\n" + body + "}"
    req = urllib.request.Request("https://api.github.com/graphql",
        data=json.dumps({"query": q, "variables": {"login": login}}).encode(),
        headers={"Authorization": f"bearer {os.environ['GITHUB_TOKEN']}", "Content-Type": "application/json"})
    data = json.load(urllib.request.urlopen(req)).get("data") or {}
    out = []
    for i, name in enumerate(SERIES):
        r = data.get(f"r{i}")
        if not r:
            out.append({"name": name, "live": False, "url": f"https://github.com/{login}/{name}"})
            continue
        lang = r["primaryLanguage"] or {}
        out.append({"name": r["name"], "description": r["description"] or "", "url": r["url"],
                    "homepage": on_site(r["homepageUrl"]) or f"{SITE}{name}/",
                    "live": not r["isEmpty"], "pushed": r["pushedAt"][:10] if r["pushedAt"] else "",
                    "language": lang.get("name", ""), "color": lang.get("color") or "#8b949e"})
    return out

def projects(login):
    user = gql({"login": login}, PROJECTS_QUERY)
    seen, out = set(), []
    # pinned repos first (pick them on your GitHub profile), then the most recently pushed
    for r in user["pinnedItems"]["nodes"] + user["repositories"]["nodes"]:
        if not r or r["name"] in seen or r["name"] in SKIP or r["name"] in SERIES:
            continue
        seen.add(r["name"])
        lang = r["primaryLanguage"] or {}
        out.append({
            "name": r["name"], "description": r["description"] or "", "url": r["url"],
            "homepage": on_site(r["homepageUrl"]), "stars": r["stargazerCount"], "pushed": r["pushedAt"][:10],
            "language": lang.get("name", ""), "color": lang.get("color") or "#8b949e",
            "pinned": r in user["pinnedItems"]["nodes"],
        })
    return out[:9]

def gql(variables, query=None):
    query = query or QUERY
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=json.dumps({"query": query, "variables": variables}).encode(),
        headers={"Authorization": f"bearer {os.environ['GITHUB_TOKEN']}", "Content-Type": "application/json"},
    )
    body = json.load(urllib.request.urlopen(req))
    if "errors" in body:
        raise SystemExit(body["errors"])
    return body["data"]["user"]

def write_sitemap(data, path="sitemap.xml"):
    """Portfolio home plus every project page served under the custom domain."""
    today = datetime.now(timezone.utc).date().isoformat()
    urls = [(SITE, today, "1.0")]
    for r in data.get("series", []) + data.get("projects", []):
        home = r.get("homepage", "")
        if r.get("live", True) and home.startswith(SITE) and home != SITE:
            urls.append((home, r.get("pushed") or today, "0.7"))
    seen, body = set(), []
    for loc, mod, pri in urls:
        if loc in seen:
            continue
        seen.add(loc)
        body.append(f"  <url><loc>{loc}</loc><lastmod>{mod}</lastmod><priority>{pri}</priority></url>")
    with open(path, "w") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + "\n".join(body) + "\n</urlset>\n")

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
        "projects": projects(login),
        "series": series(login),
    }
    os.makedirs("data", exist_ok=True)
    with open("data/stats.json", "w") as f:
        json.dump(data, f, indent=1)
    write_sitemap(data)
    print(f"{repos} repos, {stars} stars, {data['contributions']} contributions, {len(data['projects'])} projects")

if __name__ == "__main__":
    main()
