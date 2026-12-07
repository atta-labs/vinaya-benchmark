# csvq

One problem of the Vinaya benchmark: a command-line tool that runs one query against one CSV file.

## The problem

Build `csvq`, a command-line tool that runs one query against one CSV file. The full product definition is in [SPEC.md](SPEC.md). A workflow is given that file and this starter code, and plans the work itself.

## What is here

- `SPEC.md` — what to build.
- `src/cli.ts` — the command's entry point. It handles a missing query and otherwise answers "not implemented".
- `tests/` — one test for what the starter already does.
- `fixtures/people.csv` — a small example file.

## Commands

```
bun install
bun run csvq "select * from 'fixtures/people.csv'"
bun test
bun run typecheck
bun run lint
```

Bun 1.4.4. TypeScript and Biome are pinned in `package.json`.
