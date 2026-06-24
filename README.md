# Days Since

A minimal "Days Since" counter. Set an event and a date — it counts the days.

## Run locally

```bash
node server.js
```

Open [http://localhost:3000](http://localhost:3000).

## Run with Docker

```bash
docker compose up --build
```

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `SINCE_TEXT` | `something` | The event label |
| `SINCE_DATE` | `2024-01-01` | ISO date to count from |
| `PORT` | `3000` | Server port |

## Deploy with Dokploy

1. Create a Compose service in Dokploy
2. Point it at this repo, branch `main`, compose path `./docker-compose.yml`
3. Set `SINCE_TEXT`, `SINCE_DATE`, and `PORT` in the Environment tab
4. Add a domain in the Domains tab
5. Deploy

## License

MIT
