# HANDOFF: the سيلينا world page

Engineering note for whoever picks this up. It covers the code only. Nothing here is
content or copy for the page, and nothing personal about the owner belongs in this repo.

## What this is

A static pixel-art page: a small house, a street, and a girl who answers in her own
recorded voice. No framework on the page itself, no server, no network calls at runtime
apart from loading its own JSON and mp3 files. It is published from this repository by
GitHub Pages.

Two pages live here:

- `index.html`: the original page, kept exactly as it was. Do not edit it.
- `world.html`: the built app. It is generated, never hand-edited.

## Files that matter

| Path | What it owns |
| --- | --- |
| `world.html` | The whole app in one file: CSS and JS inlined, plus `<div id="root">`. Generated. |
| `world-data.json` | Every word the page says and every object it draws: `build`, `stories`, `storyOrder`, `spots`, `people`, `shop`, `shops`, `news`, `storyPool`, `creators`, `alleys`, `notebook`, `decor`. Fetched at load with `?v=BUILD`. |
| `audio/<id>.mp3` | The recorded library, one file per clip id, loaded on demand. 534 files. |
| `audio/news/` | Radio items. Each `news[]` entry carries its own path. |
| `audio/creators/` | One clip per written line of a person on the street. |
| `audio/decor/` | One clip per decor object. |

The repository carries 824 mp3 files in all: 534 in `audio/`, 250 in `audio/news/`,
32 in `audio/creators/` and 8 in `audio/decor/`. Counted with
`git ls-files | grep -c '\.mp3$'`. An earlier version of this note said 771, which
was the library before the news, creator and decor folders were added.
| `src/` (source tree, not published) | See below. |

Source files and what each one does:

- `src/main.tsx`: the app. State, audio, carrying, chasing, gifts, panels, layout.
- `src/room.tsx`, `bedroom.tsx`, `kitchen.tsx`, `study.tsx`, `street.tsx`: the drawings.
  Each is SVG in a 160x100 coordinate space, drawn as rects only.
- `src/spots.ts`: the tappable things per room, and the `Person` type for the street.
- `src/stories.ts`, `src/situations.ts`, `src/tones.ts`: the story scenes, their beats,
  and the tone that picks her voice.
- `src/data.ts`: types for `world-data.json`, the `BUILD` constant, and the loaders.
- `src/library.ts`: which clip id answers which tone; `srcFor()` builds `audio/<id>.mp3`.
- `src/clipdata.ts`: a handful of clips embedded as base64 so a side-car-less preview
  still makes sound. `src/voicemap.ts`: the id to text map.
- `src/memory.ts`: what she remembers between visits, in `localStorage`.
- `src/style.css`: the phone-first layout.

## How a build is made and pushed

1. Bundle:
   ```
   esbuild src/main.tsx --bundle --minify \
     --define:process.env.NODE_ENV='"production"' --loader:.css=css \
     --outfile=app.js --log-level=warning
   ```
2. Wrap it into `world.html`: take the original `index.html`, keep everything up to
   `</head>`, swap the `<title>`, then append
   `<style>{app.css}</style></head><body><div id="root"></div><script>{app.js}</script></body></html>`.
3. Bump the version in **both** places: `BUILD` in `src/data.ts` and `build` in
   `world-data.json`. They must be equal. The header in the corner shows it, so a cached
   page cannot pass for the current one.
4. Smoke test before publishing: load the built page in a real browser and check the
   console. A missing React import, for example, produces a blank page with one error and
   no other symptom. Then tap through the main paths by hand.
5. Push: create a classic personal access token with `repo` scope, clone shallow with it,
   copy `world.html`, `world-data.json` and any new `audio/` files into the clone, commit,
   push to `main`. Then **delete the token** and confirm the token list is empty. Pages
   redeploys in about a minute; poll the live file's hash until it matches what was built,
   rather than trusting the push.

## Data shapes

```ts
type Person = { name: string; x: number; feet: number; ids: string[]; skin: string; cloth: string; scarf: string };
// x is in the 160x100 drawing space, feet is the floor line she stands on,
// ids are clip ids picked at random, never the same one twice in a row.

type CreatorLine = { text: string; src: string; clip: string; crude?: boolean };
type Creator = { id: string; name: string; note?: string; lines: CreatorLine[] };
// text  = the written words, shown in the bubble
// src   = where the words came from, shown as a tag
// clip  = file name under audio/creators/
// crude = in the rotation, but never the first line a person says

type DecorItem = { id: string; name: string; draw: string; clip?: string; text?: string };
// draw selects the SVG art, clip is a file under audio/decor/, text is her line about it

type Spot = { n: string; x: number; y: number; w: number; h: number; ids: string[]; act?: 'book' | 'lamp' | 'radio' };
type NoteLine = { text: string; src: string };
```

Runtime state that lives on the device only:

```ts
type Gift = { item: string; from: string; placed: SceneName | null; slot: number };
// slot indexes SLOTS, four fixed points per room. placed === null means the thing is
// still in her bag and shows in the panel instead of in a room.

// localStorage key 'bn-mem-v1'
type Mem = { visits: number; last: string; prev: string; facts: Record<string, { n: number; at: string }>; recent: { k: string; at: string }[] };
// capped at 8 facts and 6 recent entries, no identifiers of any kind, and an empty
// record means she opens with nothing rather than with a guess.
```

Every line a person on the street says carries two tags in the UI: who wrote it, and the
fact that she is reading it in her own voice. Both come from the data (`src` plus a fixed
label), so a new line cannot ship without them.

## Live and working

- Story scenes with choices; her answer comes from a recorded clip chosen by tone.
- Tappable things in every room, each answering with a clip that already exists.
- The radio: a clip per item, with its own words in the bubble.
- Shops with prices, a basket, and a paper bag carried in her hands.
- Carrying the stone and the bag across rooms, with the drop spot remembered.
- Chasing: she runs from the finger and stops at a wall.
- Decor: neighbours give things, each thing can be placed in any room, moved again, and
  plays its own recording when tapped.
- The memory book: one line per page with its source under it.
- The people panel: six people, their written lines, both tags, and a portrait beside the
  line for the one who has one.
- Idle life: she breathes and blinks, stopped under `prefers-reduced-motion`.
- The opening line, built only from what is actually in the memory record.

## Unfinished or fragile

- Autoplay: nothing is heard until a real tap. This is the browser's rule, not a bug, but
  it means a silent first screen looks broken to anyone testing quickly.
- A tap can land while a scene is running, and a scene swallows it. The people panel is
  only reachable from an idle screen. Check state before concluding a panel is broken.
- The chase ends at a wall; if she is dragged into a corner first it can end early.
- Long button labels wrap at 360 wide unless they carry `.btn.short`.
- `clipdata.ts` embeds a few clips as base64. It exists so a preview without side-car
  files still speaks; it is not the whole library and should not grow.
- Arabic digits and text inside SVG `<text>` mis-shape and reverse. Words belong in the
  HTML layer; SVG carries rects only.

## Traps that already cost time

- **charset.** Keep `<meta charset="utf-8">` and write the file as UTF-8. A mangled
  Arabic letter inside a JSON string looks fine in the editor and only shows up rendered.
- **innerHTML.** Never build Arabic text with `innerHTML`; use text nodes. Same reason as
  above, one layer down.
- **Stale cache.** Bump the build in both files, and open with `?v=BUILD` when in doubt.
- **Audio elements.** One `Audio` object, reused and unlocked by the first tap. A new
  `Audio()` per clip is blocked on iOS and plays nothing, with no error.
- **Wrong handler.** The drop handler once defaulted the carried kind to `'stone'` after a
  reload, so a shop bag came back as a stone. The kind is now stored with the drop; any new
  carried thing must persist its own kind the same way.
- **Phone-sized layout.** Test at 360 wide with real taps, not at desktop width with a
  mouse. Several bugs only existed at that width.
- **Proof of sound.** The page sets `document.documentElement.dataset.bnSpeech` while a
  clip plays, and exposes the element as `window.bnAudio`. That is how a test can tell a
  real tap produced real sound instead of trusting the bubble.
