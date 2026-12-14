# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Local API

Set `VITE_API_BASE_URL` to the API server's base URL. For local development, copy
`.env.example` to `.env.development.local`. Set the same variable to the deployed
API URL in the production hosting environment. The API must allow the frontend
origin (`http://localhost:5173` in development) through CORS. Restart the Vite dev
server after changing environment variables. Game creation and proposals use
`POST` with JSON, so the API must allow the `POST` method and `Content-Type`
header for the frontend origin.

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

The setup screen creates a server-managed game with `POST /parties`:

```json
{
  "promoMin": 2020,
  "promoMax": 2026,
  "pupitre": null,
  "role": null,
  "maxPropositions": 10,
  "indiceOrdreSurnom": true
}
```

`promoMin` and `promoMax` are inclusive. The server selects uniformly among all
Fanfaron in that range, optionally restricted to the selected `pupitre` and/or
`role`. Send `null` for either attribute when it should not restrict the target.
These setup restrictions do not restrict guesses. `maxPropositions` is `5`,
`10`, `15`, or `-1` for unlimited. The creation response must include a
non-empty `partieId` and the initial `coupsRestants` (`-1` for unlimited).
Creating a game abandons the account's previous active game while preserving
its proposal history.

```json
{
  "partieId": "game-id",
  "coupsRestants": 10
}
```

Submitting a guess calls
`POST /parties/{partieId}/propositions` with
`{"fanfaronId": 123}`. The response
uses `etat` values `en_cours`, `gagne`, or `perdu`, and includes
`coupsRestants` (`-1` means unlimited) and the guessed attribute values:

```json
{
  "etat": "en_cours",
  "coupsRestants": 9,
  "surnom": { "valeur": "az", "directionCible": 1 },
  "promoEntrante": { "valeur": 2018, "directionCible": -1 },
  "pupitre": { "valeur": "Trompette", "correspond": true },
  "role": { "valeur": "Blairo", "correspond": false }
}
```

`directionCible` is `-1` when the guess is lower/before the target, `0` when
equal, and `1` when higher/after it. The surname direction is omitted when
`indiceOrdreSurnom` is false. Promo direction is always present. Surnames are
compared without case or accent differences; their arrows point left or right
toward the target's lexicographic position. The frontend reverses the promo
arrow direction because the `1A`, `2A`, etc. display order is inverse to the
numeric `promoEntrante` year. Repeated valid guesses consume a proposal; unknown
Fanfaron IDs and malformed requests do not.

When a game is won or lost, the frontend requests
`GET /parties/{partieId}/cible`. This endpoint returns only the target's public
game attributes (`surnom`, `promoEntrante`, `pupitre`, `role`) and must verify
that the authenticated account owns the game and that its state is `gagne` or
`perdu`. Return `404` for an unknown game or one owned by another account, and
`409` if the current account's game is still in progress. The target must not
be included in the creation or guess responses before the game ends.

Authentication is a prerequisite for these game endpoints and is not yet
implemented in the frontend. The API must derive the account identity from its
verified authentication mechanism, not from a client-supplied user ID. The
frontend does not restore an active game after a page refresh; a proposal
history retrieval endpoint is planned separately.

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
