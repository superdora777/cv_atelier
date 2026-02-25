# CV Atelier

A resume editor built with React + TypeScript.


[Demo](https://superdora777.github.io/cv_atelier/)

## What it does

- Edit resume content in a sidebar form
- See changes in a live A4 preview
- Switch template, theme, density, and accent
- Export preview to PDF
- Inspect design tokens on `/tokens`
- Persist data in `localStorage`

## Stack

- React 19
- TypeScript (strict)
- Vite
- MUI
- CSS Variables + CSS Modules
- react-to-print

## Run locally

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run format
npm run tokens:build
```

## Token system

Token layers:

- `src/tokens/primitives/*.json`
- `src/tokens/semantic/base.json`
- `src/tokens/themes/*.json`
- `src/tokens/density/*.json`
- `src/tokens/accent/*.json`
- `src/tokens/templates/*.json`

Build output:

- `src/styles/tokens.generated.css`
- `src/styles/tokens.registry.json`

Naming:

- `--p-*` primitives
- `--s-*` semantic
- `--cv-*` resume/template

## State

Two reducers + providers:

- resume data: `useResume` + `ResumeProvider`
- UI preferences: `usePreferences` + `PreferencesProvider`

Persistence keys:

- `cvatelier.resume.v1`
- `cvatelier.prefs.v1`

## Routing

- Uses `react-router-dom`
- Configured with `HashRouter` for reliable GitHub Pages routing
- Routes:
  - `/` editor page
  - `/tokens` token inspector

## Quality gates

- TypeScript strict mode
- ESLint
- Husky pre-commit hook:
  - `npm run typecheck`
  - `npm run lint`

## Project structure

```text
src/
  app/
  entities/
  features/
  pages/
  shared/
  styles/
  tokens/
  widgets/
  scripts/
```

## Add a template

1. Create `src/tokens/templates/<template>.json`
2. Add `src/features/templates/<Template>/...`
3. Register type in `src/entities/preferences/model/types.ts`
4. Wire in `src/features/templates/TemplateRenderer/TemplateRenderer.tsx`
5. Run `npm run tokens:build`

## Add a theme

1. Create `src/tokens/themes/<theme>.json`
2. Register type in `src/entities/preferences/model/types.ts`
3. Run `npm run tokens:build`
