<h1 align="center">sujanchhetri.github.io</h1>

<p align="center">
  My portfolio: IT support → system administration, from Darwin, NT.<br/>
  <a href="https://sujan.najusdigital.com"><b>Visit the live site → sujan.najusdigital.com</b></a>
</p>

<p align="center">
  <a href="https://sujan.najusdigital.com"><img src="img/preview.jpg" width="100%" alt="Portfolio preview" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-e34c26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS-563d7c?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-f1e05a?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/PowerShell-012456?style=flat-square&logo=powershell&logoColor=white" />
  <img src="https://img.shields.io/badge/Bash-4EAA25?style=flat-square&logo=gnubash&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3572A5?style=flat-square&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white" />
</p>

## What's in here

| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/` | The site. Plain HTML, CSS and JavaScript with no build step or framework |
| `scripts/lab/New-LabUsers.ps1` | **PowerShell.** Bulk-creates Active Directory users, OUs and groups from a CSV, with `-WhatIf` support, logging and a password hand-off file |
| `scripts/lab/delta-backup.sh` | **Bash.** Nightly backup for my home server: checks Docker containers, takes hard-linked rsync snapshots to an external SSD, and prunes old ones |
| `scripts/stats.py` | **Python.** Pulls my live GitHub stats (repos, stars, contributions, languages) through the GraphQL API |
| `.github/workflows/stats.yml` | **GitHub Actions.** Runs `stats.py` every night and commits `data/stats.json`, which the site reads |

## Features

- A river delta flowing from the portrait: each channel is a homelab project, filled with water to its real progress, plus rotating job titles
- A drawn homelab map of my Ubuntu Server, CasaOS, Docker and Tailscale setup
- A sysadmin roadmap with progress bars and certifications
- A tabbed code viewer with syntax highlighting for the lab scripts
- A live activity chart and language breakdown, refreshed nightly
- Motion switches off when the visitor's device asks for reduced motion

## Run it locally

```bash
git clone https://github.com/sujanchhetri/sujanchhetri.github.io
cd sujanchhetri.github.io
python3 -m http.server 8000   # then open http://localhost:8000
```

---

<p align="center">
  <a href="https://www.linkedin.com/in/sujanchhetri/">LinkedIn</a> ·
  <a href="https://github.com/sujanchhetri">GitHub</a> ·
  <a href="https://najusdigital.com">Najus Digital</a>
</p>
