import type { Rect } from './room';

// ركن المذاكرة: the desk with the lamp, the books, and the corkboard with her papers.
// The countdown and the timer come later, on the board.
const R: Rect[] = [
    { x: 0, y: 0, w: 160, h: 58, c: '#f1e4c9' },
    { x: 0, y: 0, w: 160, h: 2, c: '#e7d8bd' },
    { x: 0, y: 56, w: 160, h: 2, c: '#cdb894' },
    // corkboard
    { x: 86, y: 8, w: 58, h: 32, c: '#a97c4e' },
    { x: 88, y: 10, w: 54, h: 28, c: '#e9cda6' },
    { x: 92, y: 13, w: 16, h: 20, c: '#fff6da' },
    { x: 94, y: 17, w: 12, h: 1, c: '#b9a888' },
    { x: 94, y: 21, w: 12, h: 1, c: '#b9a888' },
    { x: 94, y: 25, w: 9, h: 1, c: '#b9a888' },
    { x: 112, y: 14, w: 14, h: 12, c: '#f4d7a8' },
    { x: 114, y: 18, w: 10, h: 1, c: '#b9a888' },
    { x: 114, y: 22, w: 7, h: 1, c: '#b9a888' },
    { x: 130, y: 13, w: 10, h: 22, c: '#cfe0d8' },
    { x: 132, y: 17, w: 6, h: 1, c: '#8aa89c' },
    { x: 132, y: 21, w: 6, h: 1, c: '#8aa89c' },
    { x: 132, y: 25, w: 4, h: 1, c: '#8aa89c' },
    { x: 100, y: 12, w: 2, h: 2, c: '#c8453a' },
    { x: 118, y: 12, w: 2, h: 2, c: '#2f8f7a' },
    { x: 134, y: 12, w: 2, h: 2, c: '#e0a43a' },
    // floor
    { x: 0, y: 58, w: 160, h: 42, c: '#dcbd8f' },
    { x: 0, y: 58, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 64, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 70, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 76, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 82, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 88, w: 160, h: 1, c: '#c9a877' },
    { x: 0, y: 94, w: 160, h: 1, c: '#c9a877' },
    { x: 40, y: 58, w: 1, h: 6, c: '#c9a877' },
    { x: 80, y: 58, w: 1, h: 6, c: '#c9a877' },
    { x: 120, y: 58, w: 1, h: 6, c: '#c9a877' },
    { x: 20, y: 64, w: 1, h: 6, c: '#c9a877' },
    { x: 60, y: 64, w: 1, h: 6, c: '#c9a877' },
    { x: 100, y: 64, w: 1, h: 6, c: '#c9a877' },
    { x: 140, y: 64, w: 1, h: 6, c: '#c9a877' },
    // desk: top at the floor line, front and drawers coming towards the viewer
    { x: 66, y: 58, w: 90, h: 5, c: '#b47e50' },
    { x: 66, y: 58, w: 90, h: 2, c: '#c9945f' },
    { x: 66, y: 63, w: 90, h: 11, c: '#a97c4e' },
    { x: 66, y: 74, w: 90, h: 2, c: '#8a5a3a' },
    { x: 70, y: 65, w: 40, h: 8, c: '#b98d5f' },
    { x: 114, y: 65, w: 38, h: 8, c: '#b98d5f' },
    { x: 88, y: 66, w: 3, h: 2, c: '#e0a43a' },
    { x: 132, y: 66, w: 3, h: 2, c: '#e0a43a' },
    { x: 68, y: 76, w: 5, h: 12, c: '#8a5a3a' },
    { x: 148, y: 76, w: 5, h: 12, c: '#8a5a3a' },
    { x: 70, y: 88, w: 84, h: 2, c: '#c2a071' },
    // desk lamp standing on the desk top
    { x: 72, y: 52, w: 9, h: 6, c: '#d6a64c' },
    { x: 75, y: 46, w: 2, h: 7, c: '#896334' },
    { x: 71, y: 40, w: 12, h: 7, c: '#e8c76a' },
    { x: 73, y: 38, w: 8, h: 2, c: '#f2d98a' },
    { x: 68, y: 47, w: 18, h: 4, c: '#f6e6a8' },
    // books on the desk top
    { x: 92, y: 52, w: 16, h: 6, c: '#326b62' },
    { x: 94, y: 54, w: 12, h: 1, c: '#234e48' },
    { x: 108, y: 54, w: 14, h: 4, c: '#b0603f' },
    { x: 108, y: 54, w: 14, h: 1, c: '#c9805f' },
    { x: 124, y: 52, w: 10, h: 6, c: '#fff6da' },
    { x: 126, y: 54, w: 6, h: 1, c: '#b39261' },
    // chair with a back, pulled out in front of the desk: the back stays below the
    // desk top so it never reads as a box lying on the desk
    { x: 95, y: 90, w: 28, h: 2, c: '#c2a071' },
    { x: 97, y: 64, w: 18, h: 12, c: '#7a4a2a' },
    { x: 99, y: 66, w: 14, h: 8, c: '#96603c' },
    { x: 94, y: 76, w: 24, h: 5, c: '#96603c' },
    { x: 94, y: 81, w: 24, h: 2, c: '#6d3f22' },
    { x: 96, y: 83, w: 3, h: 7, c: '#6d3f22' },
    { x: 113, y: 83, w: 3, h: 7, c: '#6d3f22' },
    // books stacked on the floor
    { x: 12, y: 78, w: 20, h: 4, c: '#2f8f7a' },
    { x: 13, y: 74, w: 18, h: 4, c: '#e0a43a' },
    { x: 15, y: 70, w: 14, h: 4, c: '#b0603f' },
    { x: 14, y: 88, w: 22, h: 2, c: '#c2a071' },
];

export default R;
