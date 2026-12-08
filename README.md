# ARCBOUND

Close the circuit. Survive the chaos.

ARCBOUND is a 2D electrical survival arcade game for Reddit. Draw closed
circuits around enemies while exposed wires can be cut. Daily seeded challenges
and Reddit leaderboards make each run competitive.

## Stack

Devvit Web, Phaser, TypeScript, Vite, Hono, and Devvit Redis.

## Development

```bash
npm install
npm run test:types
npm run build
npm run dev
```

`npm run dev` starts the official Devvit playtest workflow. The Phaser
foundation scene is available through the `game` web entrypoint.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and
[docs/ROADMAP.md](docs/ROADMAP.md) for ownership boundaries and scope.
