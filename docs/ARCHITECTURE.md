# ARCBOUND Architecture

```text
src/client   Phaser game, input, HUD, and presentation
src/server   Hono routes, Devvit services, validation, Redis integration
src/shared   Contracts shared by client and server; no platform side effects
public       Static assets and visual-effect resources
tools        TypeScript project references used by the official scaffold
```

Developer A owns Phaser scenes and gameplay simulation under `src/client`.
Developer B owns Devvit integration, daily challenges, Redis, and deployment
under `src/server`. Both developers consume and extend the contracts in
`src/shared/contracts.ts`; avoid importing server or client modules there.

The Devvit configuration remains the source of truth for web entrypoints,
server output, media, permissions, and lifecycle routes. The game entrypoint
is `src/client/game.html`; the server entrypoint is `src/server/index.ts`.

## Event boundary

Phaser emits typed `GameplayEvent` values from the client game layer. The UI
may consume those events for HUD updates. Completed `GameResult` values are the
only gameplay payload intended for server submission.
