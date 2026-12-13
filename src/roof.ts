import type { Rect } from './room';

// The roof: the parapet, the water tank, the pots and the washing line, with the
// street's rooftops behind. Same language, same 160x100 grid.
const R: Rect[] = [
    // sky
    { x: 0, y: 0, w: 160, h: 56, c: '#cfe4ea' },
    { x: 0, y: 0, w: 160, h: 6, c: '#c2dbe2' },
    { x: 0, y: 40, w: 160, h: 16, c: '#efdcbb' },
    // sun
    { x: 118, y: 8, w: 12, h: 12, c: '#f6d98a' },
    { x: 120, y: 10, w: 8, h: 8, c: '#fbeab4' },
    // rooftops behind
    { x: 0, y: 34, w: 34, h: 22, c: '#cbb9a6' },
    { x: 30, y: 26, w: 26, h: 30, c: '#c3b3a0' },
    { x: 54, y: 38, w: 30, h: 18, c: '#d2c3ad' },
    { x: 82, y: 30, w: 34, h: 26, c: '#c8b8a4' },
    { x: 114, y: 36, w: 26, h: 20, c: '#d6c8b2' },
    { x: 138, y: 30, w: 22, h: 26, c: '#cbb9a6' },
    { x: 8, y: 40, w: 6, h: 6, c: '#8a7a68' },
    { x: 20, y: 40, w: 6, h: 6, c: '#8a7a68' },
    { x: 38, y: 32, w: 6, h: 6, c: '#8a7a68' },
    { x: 90, y: 36, w: 6, h: 6, c: '#8a7a68' },
    { x: 102, y: 36, w: 6, h: 6, c: '#8a7a68' },
    { x: 146, y: 36, w: 6, h: 6, c: '#8a7a68' },
    // the parapet
    { x: 0, y: 52, w: 160, h: 10, c: '#d8c9b0' },
    { x: 0, y: 52, w: 160, h: 2, c: '#c2b39a' },
    { x: 0, y: 60, w: 160, h: 2, c: '#b9a888' },
    // roof floor
    { x: 0, y: 62, w: 160, h: 38, c: '#cfc0a6' },
    { x: 0, y: 62, w: 160, h: 1, c: '#b9a888' },
    { x: 0, y: 70, w: 160, h: 1, c: '#c2b39a' },
    { x: 0, y: 78, w: 160, h: 1, c: '#c2b39a' },
    { x: 0, y: 86, w: 160, h: 1, c: '#c2b39a' },
    { x: 0, y: 94, w: 160, h: 1, c: '#c2b39a' },
    // water tank
    { x: 112, y: 16, w: 30, h: 22, c: '#c9c2b0' },
    { x: 112, y: 16, w: 30, h: 3, c: '#dcd6c6' },
    { x: 112, y: 34, w: 30, h: 4, c: '#a9a394' },
    { x: 116, y: 38, w: 3, h: 12, c: '#8a8578' },
    { x: 135, y: 38, w: 3, h: 12, c: '#8a8578' },
    { x: 120, y: 24, w: 14, h: 1, c: '#b3ad9d' },
    // washing line
    { x: 60, y: 22, w: 1, h: 18, c: '#8a8578' },
    { x: 104, y: 22, w: 1, h: 18, c: '#8a8578' },
    { x: 60, y: 22, w: 45, h: 1, c: '#8a8578' },
    { x: 68, y: 23, w: 12, h: 12, c: '#2f8f7a' },
    { x: 68, y: 23, w: 12, h: 2, c: '#3aa38c' },
    { x: 86, y: 23, w: 10, h: 9, c: '#e0a43a' },
    { x: 86, y: 23, w: 10, h: 2, c: '#f0b95c' },
    // pots with plants
    { x: 12, y: 50, w: 12, h: 12, c: '#b0603f' },
    { x: 10, y: 46, w: 16, h: 5, c: '#4f7d4a' },
    { x: 13, y: 42, w: 10, h: 4, c: '#6a9a5e' },
    { x: 30, y: 52, w: 10, h: 10, c: '#b0603f' },
    { x: 29, y: 48, w: 12, h: 4, c: '#4f7d4a' },
    { x: 31, y: 45, w: 8, h: 3, c: '#6a9a5e' },
    // a low bench and a bucket
    { x: 122, y: 66, w: 22, h: 4, c: '#a97c4e' },
    { x: 125, y: 70, w: 3, h: 8, c: '#8a5a3a' },
    { x: 138, y: 70, w: 3, h: 8, c: '#8a5a3a' },
    { x: 96, y: 76, w: 12, h: 12, c: '#8a9a90' },
    { x: 96, y: 76, w: 12, h: 2, c: '#a3b2a8' },
    { x: 95, y: 86, w: 14, h: 2, c: '#b9a888' },
];

export default R;
