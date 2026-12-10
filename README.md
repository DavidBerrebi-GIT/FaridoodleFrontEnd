# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Local API

Set `VITE_API_BASE_URL` to the API server's base URL. For local development, copy
`.env.example` to `.env.development.local`. Set the same variable to the deployed
API URL in the production hosting environment. The API must allow the frontend
origin (`http://localhost:5173` in development) through CORS. Restart the Vite dev
server after changing environment variables.

The frontend loads filter options from `GET /filtres`:

```json
{
  "promoEntrante": [2026],
  "pupitre": ["Trombone", "Saxophone", "Gros", "Basse", "Trompette"],
  "role": [
    "President",
    "ChefMu",
    "Tresorier",
    "RespoCom",
    "RespoBière",
    "RespoPrev",
    "RoiDesBlairo",
    "Blairo"
  ]
}
```

Candidate surnames come from `GET /fanfarons`, which returns a list of objects
with `id` and `surnom` properties. The frontend sends selected filters as
optional query parameters (`promoEntrante`, `pupitre`, and `role`); when multiple
filters are selected, the API combines them with AND. The response contains only
the candidate IDs and surnames.

Submitting a guess calls `GET /proposition?id=<id>`. The response contains each
displayed attribute as an object with its proposed value and whether it matches
the target, for example:

```json
{
  "surnom": { "valeur": "Débile Zola", "correspond": false },
  "promoEntrante": { "valeur": 2026, "correspond": true },
  "pupitre": { "valeur": "Trompette", "correspond": true },
  "role": { "valeur": "Blairo", "correspond": false }
}
```

The game is won when `surnom.correspond` is `true`. Replaying calls
`POST /nouvelleCibleAleatoire`, which draws a new global target. Any successful
2xx response is accepted, and its body is ignored so the target is not exposed
to the frontend. The target is currently shared between all clients, so
replaying changes it for everyone.

## Apparence

The interface uses the Farigoule-inspired ivory, purple, leaf-green, and gold
palette. The theme follows the operating system by default; the header toggle
overrides it for the current browser tab. The optional `public/farigoule.png`
logo is local-only and ignored by Git, so the interface hides it when it is
absent.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
