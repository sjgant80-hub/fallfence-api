# fallfence-api

`@ai-native-solutions/fallfence-api` — HTTP wrapper around [`@ai-native-solutions/fallfence-sdk`](https://github.com/sjgant80-hub/fallfence-sdk). Express server, drop-in Docker.

## Run

```bash
npx @ai-native-solutions/fallfence-api
# → listening on http://localhost:3939
```

### Docker

```bash
docker compose up -d
```

## Endpoints

| Method | Path | Body |
|---|---|---|
| GET | `/` | — |
| GET | `/health` | — |
| POST | `/analyze` | `{ text, context?, overrideTechnique?, calibrate? }` |
| POST | `/detect_archetype` | `{ text }` |
| POST | `/kill_shot_check` | `{ text }` |
| POST | `/draft_responses` | `{ text, technique, context? }` |
| GET | `/archetypes` | — |
| GET | `/techniques` | — |
| GET | `/matrix` | — |

## curl

```bash
curl -s http://localhost:3939/health

curl -s -X POST http://localhost:3939/analyze \
  -H 'content-type: application/json' \
  -d '{"text":"You don'"'"'t really understand epistemology.","context":"thread"}'

curl -s -X POST http://localhost:3939/kill_shot_check \
  -H 'content-type: application/json' \
  -d '{"text":"whatever"}'

curl -s http://localhost:3939/matrix
```

## Environment

- `PORT` (default `3939`)

## License

MIT · AI-Native Solutions
