import type { Rect } from './room';

// The kitchen. The rule that makes furniture read as furniture: a thing that stands
// on the floor starts at the floor line and comes towards the viewer, it does not
// float on the wall. So the counter runs from the floor line down, and the kettle
// and the jars sit on top of it, above the line.
const R: Rect[] = [
    { x: 0, y: 0, w: 160, h: 58, c: '#f2e8d2' },
    // wall tiles
    { x: 0, y: 10, w: 160, h: 1, c: '#e6dbc2' },
    { x: 0, y: 20, w: 160, h: 1, c: '#e6dbc2' },
    { x: 0, y: 30, w: 160, h: 1, c: '#e6dbc2' },
    { x: 0, y: 40, w: 160, h: 1, c: '#e6dbc2' },
    { x: 0, y: 50, w: 160, h: 1, c: '#e6dbc2' },
    { x: 20, y: 0, w: 1, h: 10, c: '#e6dbc2' },
    { x: 60, y: 0, w: 1, h: 10, c: '#e6dbc2' },
    { x: 100, y: 0, w: 1, h: 10, c: '#e6dbc2' },
    { x: 140, y: 0, w: 1, h: 10, c: '#e6dbc2' },
    { x: 40, y: 10, w: 1, h: 10, c: '#e6dbc2' },
    { x: 80, y: 10, w: 1, h: 10, c: '#e6dbc2' },
    { x: 120, y: 10, w: 1, h: 10, c: '#e6dbc2' },
    { x: 20, y: 20, w: 1, h: 10, c: '#e6dbc2' },
    { x: 60, y: 20, w: 1, h: 10, c: '#e6dbc2' },
    { x: 100, y: 20, w: 1, h: 10, c: '#e6dbc2' },
    { x: 140, y: 20, w: 1, h: 10, c: '#e6dbc2' },
    { x: 40, y: 30, w: 1, h: 10, c: '#e6dbc2' },
    { x: 80, y: 30, w: 1, h: 10, c: '#e6dbc2' },
    { x: 120, y: 30, w: 1, h: 10, c: '#e6dbc2' },
    // window
    { x: 12, y: 6, w: 34, h: 24, c: '#8a6a4a' },
    { x: 15, y: 9, w: 28, h: 18, c: '#cfe4ea' },
    { x: 15, y: 9, w: 28, h: 4, c: '#e7f2f4' },
    { x: 28, y: 9, w: 2, h: 18, c: '#8a6a4a' },
    { x: 15, y: 16, w: 28, h: 2, c: '#8a6a4a' },
    { x: 10, y: 29, w: 38, h: 3, c: '#a97c4e' },
    // wall cabinet with two doors
    { x: 54, y: 12, w: 40, h: 26, c: '#b98d5f' },
    { x: 54, y: 12, w: 40, h: 2, c: '#8a6a4a' },
    { x: 56, y: 14, w: 18, h: 22, c: '#c9a877' },
    { x: 76, y: 14, w: 16, h: 22, c: '#c9a877' },
    { x: 64, y: 24, w: 3, h: 2, c: '#8a6a4a' },
    { x: 83, y: 24, w: 3, h: 2, c: '#8a6a4a' },
    { x: 54, y: 38, w: 40, h: 2, c: '#a97c4e' },
    // open shelf with jars
    { x: 100, y: 22, w: 46, h: 2, c: '#a97c4e' },
    { x: 102, y: 12, w: 7, h: 10, c: '#d7a75f' },
    { x: 102, y: 12, w: 7, h: 2, c: '#f5db9d' },
    { x: 111, y: 14, w: 6, h: 8, c: '#6e9c8a' },
    { x: 111, y: 14, w: 6, h: 2, c: '#b2d1af' },
    { x: 119, y: 15, w: 5, h: 7, c: '#b46d49' },
    { x: 126, y: 13, w: 7, h: 9, c: '#d7a75f' },
    { x: 135, y: 16, w: 6, h: 6, c: '#6e9c8a' },
    // floor tiles
    { x: 0, y: 58, w: 160, h: 42, c: '#e8d8b8' },
    { x: 0, y: 76, w: 160, h: 1, c: '#d8c9a4' },
    { x: 0, y: 84, w: 160, h: 1, c: '#d8c9a4' },
    { x: 0, y: 92, w: 160, h: 1, c: '#d8c9a4' },
    { x: 0, y: 100, w: 160, h: 1, c: '#d8c9a4' },
    { x: 24, y: 76, w: 1, h: 8, c: '#d8c9a4' },
    { x: 56, y: 76, w: 1, h: 8, c: '#d8c9a4' },
    { x: 88, y: 76, w: 1, h: 8, c: '#d8c9a4' },
    { x: 120, y: 76, w: 1, h: 8, c: '#d8c9a4' },
    { x: 8, y: 84, w: 1, h: 8, c: '#d8c9a4' },
    { x: 40, y: 84, w: 1, h: 8, c: '#d8c9a4' },
    { x: 72, y: 84, w: 1, h: 8, c: '#d8c9a4' },
    { x: 104, y: 84, w: 1, h: 8, c: '#d8c9a4' },
    { x: 136, y: 84, w: 1, h: 8, c: '#d8c9a4' },
    // the counter: top surface at the floor line, front face coming forward
    { x: 6, y: 58, w: 148, h: 5, c: '#c9a877' },
    { x: 6, y: 58, w: 148, h: 2, c: '#d9bb8a' },
    { x: 6, y: 63, w: 148, h: 12, c: '#6a886f' },
    { x: 6, y: 63, w: 148, h: 1, c: '#7d9a80' },
    { x: 6, y: 74, w: 148, h: 2, c: '#456951' },
    { x: 18, y: 65, w: 28, h: 8, c: '#5d7a63' },
    { x: 52, y: 65, w: 28, h: 8, c: '#5d7a63' },
    { x: 96, y: 65, w: 36, h: 8, c: '#5d7a63' },
    // sink in the counter top
    { x: 50, y: 58, w: 22, h: 4, c: '#5a6b60' },
    { x: 60, y: 52, w: 2, h: 6, c: '#8a9a90' },
    { x: 60, y: 51, w: 5, h: 2, c: '#8a9a90' },
    // kettle on the counter
    { x: 78, y: 48, w: 11, h: 10, c: '#c48447' },
    { x: 78, y: 48, w: 11, h: 2, c: '#d69a5f' },
    { x: 76, y: 51, w: 3, h: 3, c: '#c48447' },
    { x: 88, y: 49, w: 2, h: 5, c: '#885431' },
    { x: 81, y: 44, w: 5, h: 2, c: '#885431' },
    // sack of vegetables and a stool, both standing on the floor in front
    { x: 12, y: 78, w: 16, h: 14, c: '#c98b4b' },
    { x: 12, y: 78, w: 16, h: 2, c: '#d9a06b' },
    { x: 16, y: 81, w: 3, h: 3, c: '#4f7d4a' },
    { x: 21, y: 83, w: 3, h: 3, c: '#e0a43a' },
    { x: 13, y: 92, w: 14, h: 2, c: '#c2a071' },
    { x: 118, y: 76, w: 24, h: 5, c: '#a97c4e' },
    { x: 121, y: 81, w: 3, h: 10, c: '#8a5a3a' },
    { x: 136, y: 81, w: 3, h: 10, c: '#8a5a3a' },
    { x: 119, y: 91, w: 22, h: 2, c: '#c2a071' },
];

export default R;
