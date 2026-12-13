# selina — بيت سيلينا

A small pixel-art world: a cartoon Egyptian girl, her house, her street, and the
people and things she meets there. It runs as a static site on GitHub Pages.

## The pages

| File | What it is |
| --- | --- |
| `index.html` | The first look of the site. **Do not change it.** |
| `my_little_world.html` | A page he uploaded himself. **Do not change it.** |
| `world.html` | The pixel world. This is a **build output** — it is generated from source, so do not hand-edit it. Everything a person reads or hears is *not* here; it is in `world-data.json`. |

Open the pixel world with a version query so the browser cannot serve an old copy:

```
https://herooex45-max.github.io/selina/world.html?v=14
```

The number in the top bar (`نسخة 14`) is the build. It comes from `BUILD` in
`world-data.json` and is checked against the `?v=` in the URL by eye, not by code.

## Where the words live

**`world-data.json` is the content file.** Everything that a person reads, hears,
or taps is in there, so it can be edited without touching code:

```jsonc
{
  "build": "14",                  // bump with every push; shown in the corner
  "stories": {                    // a scene is a small tree of beats
    "nadia": {
      "id": "nadia",
      "title": "طنط نادية في الشارع",
      "place": "street",          // room: room | bedroom | kitchen | study | street
      "who": "طنط نادية",
      "setup": "…",               // the situation line at the top of the panel
      "start": "b1",              // the first beat
      "beats": {
        "b1": {
          "say": [{ "ids": ["c06l01"], "who": "طنط نادية" }],
          "choices": [{ "ids": ["wm01"], "next": "b2a" }]
        },
        "b4c": { "say": [{ "ids": ["c06l08"], "who": "طنط نادية" }], "end": "…" }
      }
    }
  },
  "storyOrder": ["nadia", "momen", "hanafi", "lotfy"],
  "spots":  { "street": [{ "n": "الشمسية", "x": 2, "y": 20, "w": 58, "h": 8, "ids": ["q01"] }] },
  "people": { "street": [{ "name": "طنط نادية", "x": 100, "feet": 90, "ids": ["c06l01"], "skin": "#c68c5c", "cloth": "#8a4a8c", "scarf": "#3a2a44" }] },
  "shop":   { "grocer": [{ "id": "tea", "name": "شاي", "price": 12 }] }
}
```

Rules the content has to keep:

- **`ids` are audio clip ids, never invented words.** The page plays
  `audio/<id>.mp3` and shows the clip's own transcript in the bubble.
- **A beat with `choices` must point at beats that exist.** A beat with no
  `choices` must have an `end`, or the scene stops with nothing to press.
- **Her lines are her recordings.** The button text is the transcript of the
  clip in `ids[0]`, so the button always says what she will actually say.
- **Other people's lines** (ids starting `c` or `g`) have no transcript, so their
  bubble shows the speaker's name from `who`. Do not write words for them.

## Audio

`audio/<id>.mp3` holds every recording, loaded on demand (never bundled):

- `v…`, `q…`, `k…`, `t…`, `wm…`, `pl…`, `an…`, `w…`, `h…` — **her** lines.
- `c01…c17` — the seventeen neighbours. Slots: `l01` greeting, `l02`–`l04` chat,
  `l05` knock or sales pitch, `l06` happy, `l07` let-down, `l08` goodbye,
  plus `chant`.
- `g01…g05` — visitors from outside the street, same slot idea, thirty slots.

## Coordinates

The scene is an SVG in a `160 × 100` box. `spots` use `x, y, w, h` in that box;
`people` use `x` (left edge) and `feet` (the ground line).

## Source

`world.html` is built from a TypeScript/React project (rooms drawn as rects,
`world-data.json` fetched at load, audio via `audio/<id>.mp3`). Rebuild and push
the new `world.html` after changing code; changing only `world-data.json` needs
no rebuild at all.
