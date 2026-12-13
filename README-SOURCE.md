# Source for the سيلينا world page

This branch holds the source the published page is built from. `main` holds the
published artefacts (`world.html`, `world-data.json`, `audio/`), and that is what
Pages serves. Nothing here changes the live page.

## Build it

```
npm install
npm run build          # writes world.html
npm run build:67       # same, after setting the version to 67 in both places
npm run check          # only verify src/data.ts and world-data.json agree
```

`node build.mjs` does the two steps the page has always been built with: esbuild
bundles `src/main.tsx` into one JS file and one CSS file, then both are inlined
into a copy of `index.html` and written to `world.html`. `index.html` is the
original page and is never edited; the built page carries its own title.

The version number matters: it is shown in the corner of the page and appended to
the data fetch, and it is the only thing that stops a cached copy from passing for
the current one. It lives in `src/data.ts` (`BUILD`) and in `world-data.json`
(`build`), and the build refuses to run when they disagree.

## What is where

| Path | What it owns |
| --- | --- |
| `src/main.tsx` | The app: state, audio, carrying, chasing, gifts, panels, layout. |
| `src/room.ts`, `bedroom.ts`, `kitchen.ts`, `study.ts`, `street.ts`, `roof.ts` | The drawings. SVG in a 160x100 space, rects only. |
| `src/spots.ts` | Tappable things per room, and the `Person` type for the street. |
| `src/stories.ts`, `situations.ts`, `tones.ts`, `scenes.ts` | Story scenes, their beats, and the tone that picks her voice. |
| `src/data.ts` | Types for `world-data.json`, the `BUILD` constant, the loaders. |
| `src/library.ts` | Which clip id answers which tone; `srcFor()` builds `audio/<id>.mp3`. |
| `src/clipdata.ts` | 59 clips embedded as base64 (see below). |
| `src/voicemap.ts` | The id to text map. |
| `src/memory.ts` | What she remembers between visits, in `localStorage`. |
| `src/style.css` | The phone-first layout. |

## Content is not in this branch

`world-data.json` (every word and every object) and `audio/` live on `main`. The
build works without them; the page does not, so check `main` out next to this
branch when you want to run it end to end.

## clipdata.ts: 59 embedded clips

59 clips are embedded as base64 so a preview with no side-car files still speaks.
They are 628 KB of mp3, which is most of the page size.

- 17 of them (`v01` to `v17`) also exist as files in `main`: `audio/v01.mp3` and so on.
- The other 42 (`an01` to `an16`, `pl01` to `pl10`, `wm01` to `wm16`) exist
  **only** as base64 inside `clipdata.ts`. There are no file copies in the repo.
  The source mp3 files do exist outside the repo, in the folder the recordings were
  delivered to, named `<id>-<hash>.mp3`, and their bytes are identical to the
  embedded copies.

`srcFor()` in `library.ts` prefers the embedded copy when there is one and only
falls back to `audio/<id>.mp3`, so an embedded clip never needs a file next to the
page.

## Audio counts

`main` carries 824 mp3 files:

| Folder | Files | What they are |
| --- | --- | --- |
| `audio/` | 534 | Her own library, one file per clip id. |
| `audio/news/` | 250 | Radio items, each referenced by path in the data. |
| `audio/creators/` | 32 | 23 written lines plus the 9 clips of the one person whose lines are read in a second voice. |
| `audio/decor/` | 8 | One per decor object. |

Counted with `git ls-files | grep -c '\.mp3$'`.

## What a fresh build does not reproduce byte for byte

The published `world.html` and a fresh build from this branch (esbuild 0.24.0) differ
by **17 bytes**, in two places:

- 13 bytes: the fresh build starts its script with `"use strict";`; the published one
  does not. This puts the whole bundle in strict mode.
- 4 bytes: the `__toESM(require_react(), 1)` interop flag, twice.

Everything else, including the CSS, is byte-identical. The published file was evidently
built with a different esbuild. Strict mode can change behaviour in principle, so
smoke-test a fresh build in a real browser, on a phone, before publishing it. A jsdom
run of the same build boots with no errors and renders the same DOM as the old build.

## Slim build

`npm run build:slim` produces the same page without the 59 embedded clips: about
278 KB instead of 1.1 MB. Every clip is then loaded from `audio/<id>.mp3` when first
needed, exactly like the other 765 already are. Use it for the published page, but
only after the 42 clips that exist nowhere else (`an01` to `an16`, `pl01` to `pl10`,
`wm01` to `wm16`) have been added to `audio/` on `main`; until they are there those
lines fall back to silence. The default build is unchanged and still plays everything on
a preview host with no side-car files.

## Type check

`npm run typecheck` runs `tsc --noEmit` (strict). The build itself does not type-check,
because esbuild only strips types.
