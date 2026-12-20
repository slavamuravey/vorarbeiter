# Vorarbeiter

A simple TypeScript service container (IoC / DI) library. Single source file: `src/index.ts` (~380 lines), no runtime dependencies.

## Commands

- `npm run lint` — ESLint 10 flat config (`eslint.config.mjs`) over the whole repo: `@eslint/js` + `typescript-eslint` recommended, prettier (printWidth 120, arrowParens avoid, no trailing commas) via `eslint-plugin-prettier`, sorted imports via `simple-import-sort`, plus `curly: all` and `no-param-reassign`
- `npm test` — vitest run (`src/index.test.ts`)
- `npm run coverage` — vitest with v8 coverage and hard 100% thresholds (lines/branches/functions/statements); keep `src/index.ts` fully covered
- `npm run typecheck` — `tsc --noEmit` over `src` + `example` via `tsconfig.typecheck.json`; run it on every change to verify types are intact
- `npm run build` — full build: `build:es` (tsc → `es/`), `build:dist` (rollup → CJS/ESM/UMD dev + `.min.js` prod in `dist/`), `build:types` (tsc → `dist/index.d.ts`)
- `npm run clean` — removes `dist/` and `es/`
- `npm run example` — runs `example/example.ts` via tsx
- `npm run docs` — TypeDoc + typedoc-plugin-markdown → `docs/` (committed to the repo; README links to `docs/README.md`); included in `npm run build`. Source links are pinned via `--gitRevision $(git describe --tags --abbrev=0 || echo main)` so rebuilds don't churn commit hashes into every file; after cutting a release tag, regenerate and commit docs so links follow the new tag

CI (`.github/workflows/ci.yml`): lint, then test on Node via `./.github/actions/setup`.

## Architecture

Public API is everything exported from `src/index.ts`:

- **Spec building**: `createServiceSpecBuilder()` → `ServiceSpecBuilder.set(id, factory)` returns a fluent `ServiceDefinitionBuilder` with `.shared()` (default) / `.transient()` / `.scoped(contextResolver)` / `.withInjector(injector)`; finalize with `.getServiceSpec()`.
- **Container**: `createServiceContainer(spec)` → `ServiceContainerImpl` with `get<T>(id)` / `has(id)`. Service ids are `string | symbol`.
- **Factories** may be plain functions `(container) => T` or objects implementing `{ create(container) }`. Same duck-typing for injectors and context resolvers.
- **Scopes**: shared = single instance cached in a Map; transient = new instance per `get`; scoped = one instance per resolved context object (WeakMap keyed by context). Scoped contexts commonly come from `AsyncLocalStorage`.
- **Circular deps** detected via a `loading` Set during creation → throws `ServiceCircularReferenceError`; unknown id → `UnknownServiceError`.
- `has(id)` checks the spec (registered services), not the instantiation cache.

## Conventions

- TypeScript strict mode, target es2022, ESM source. Interface + Impl class pattern (e.g. `ServiceContainer` / `ServiceContainerImpl`).
- Keep changes minimal and matching existing style (prettier-enforced). No comments unless logic is non-obvious.
- Examples live in `example/` and are compiled with the main tsconfig's sibling configs; keep them working.
- Git remotes: `origin` (slavamuravey/vorarbeiter) and `sashauly` fork. Current version tag: 8.0.0.

## Commit rules

- Format: Conventional Commits — `type: summary` (types: `fix`, `feat`, `chore`, `docs`, `refactor`, `test`, `build`). Optional scope in parentheses, e.g. `fix(build): ...`.
- Summary in English, imperative mood, lowercase after the type, no trailing period, ≤72 chars.
- Body (after blank line): explain what was wrong / what changed and why; wrap at ~72 chars. Mention added tests when a fix includes a regression test.
- Stage only files related to the change (`git add <files>`); never sweep in unrelated untracked/modified files without asking.
- Before committing, ensure `npm test`, `npm run typecheck` and `npm run lint` all pass.
- Do not bump versions or create tags unless explicitly asked.
- Do not `git push` unless explicitly asked.