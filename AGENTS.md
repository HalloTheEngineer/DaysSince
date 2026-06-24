# AGENTS.md

## Stack

- Node.js (zero dependencies) serving a static HTML page
- Docker Compose for deployment

## Env vars (set in docker-compose.yml)

| Var | Default | Purpose |
|---|---|---|
| `SINCE_TEXT` | `something` | The "since {X}" label |
| `SINCE_DATE` | `2024-01-01` | ISO date to count from |
| `PORT` | `3000` | Server port |

## Commands

- **Dev**: `node server.js` (needs `SINCE_TEXT` / `SINCE_DATE` env vars or uses defaults)
- **Docker**: `docker compose up --build`
- **Single test run**: open `http://localhost:3000` after starting

## Deploy (Dokploy)

1. Create a Compose service in Dokploy (Docker Compose type)
2. Point it at this repo, branch `main`, compose path `./docker-compose.yml`
3. Set `SINCE_TEXT`, `SINCE_DATE`, `PORT` in the Dokploy environment variables UI
4. Add a domain in the Domains tab (or update the `Host()` label in `docker-compose.yml`)
5. Deploy

Dokploy uses Traefik for routing — the compose file already includes the `dokploy-network` and Traefik labels.

## Conventions

- No build step, no transpilation, no dependencies
- Env vars are injected server-side into the HTML at request time
- Keep it simple: vanilla JS, no frameworks
