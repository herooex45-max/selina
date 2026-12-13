// Used by `npm run build:slim` in place of clipdata.ts: no clip is embedded, so every
// line is loaded from audio/<id>.mp3 next to the page. Every id in clipdata.ts must
// exist as a file in audio/ before a slim build is published.
export const CLIP_DATA: Record<string, string> = {};
export const TAP_DATA: Record<string, string> = {};
