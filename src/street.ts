import type { Rect } from './room';

// The street outside her house, same language as the rooms: flat blocks, one warm
// light from the left, shades instead of lines. The shop with the striped awning
// and the vegetable stall stand in for the market, so street and market are one
// drawing.
const R: Rect[] = [
    // sky and horizon
    { x: 0, y: 0, w: 160, h: 60, c: '#d7e7e4' },
    { x: 0, y: 0, w: 160, h: 3, c: '#c9dcd8' },
    { x: 0, y: 42, w: 160, h: 18, c: '#efdcbb' },
    // far buildings
    { x: 0, y: 26, w: 40, h: 34, c: '#cbb9a6' },
    { x: 36, y: 18, w: 30, h: 42, c: '#c3b3a0' },
    { x: 64, y: 30, w: 34, h: 30, c: '#d2c3ad' },
    { x: 96, y: 14, w: 40, h: 46, c: '#c8b8a4' },
    { x: 132, y: 24, w: 28, h: 36, c: '#d6c8b2' },
    // their small windows
    { x: 6, y: 32, w: 6, h: 6, c: '#8a7a68' },
    { x: 18, y: 32, w: 6, h: 6, c: '#8a7a68' },
    { x: 42, y: 24, w: 6, h: 6, c: '#8a7a68' },
    { x: 52, y: 24, w: 6, h: 6, c: '#8a7a68' },
    { x: 70, y: 36, w: 6, h: 6, c: '#8a7a68' },
    { x: 84, y: 36, w: 6, h: 6, c: '#8a7a68' },
    { x: 104, y: 20, w: 7, h: 7, c: '#8a7a68' },
    { x: 116, y: 20, w: 7, h: 7, c: '#8a7a68' },
    { x: 128, y: 20, w: 7, h: 7, c: '#8a7a68' },
    { x: 140, y: 30, w: 7, h: 7, c: '#8a7a68' },
    // her house front and the shop
    { x: 4, y: 30, w: 54, h: 30, c: '#e6d3ae' },
    { x: 4, y: 30, w: 54, h: 2, c: '#d3bd93' },
    { x: 6, y: 24, w: 50, h: 6, c: '#8a5a3a' },
    { x: 8, y: 25, w: 46, h: 2, c: '#f0d9b5' },
    // striped awning
    { x: 2, y: 20, w: 58, h: 6, c: '#2f8f7a' },
    { x: 2, y: 20, w: 6, h: 6, c: '#f0d9b5' },
    { x: 14, y: 20, w: 6, h: 6, c: '#f0d9b5' },
    { x: 26, y: 20, w: 6, h: 6, c: '#f0d9b5' },
    { x: 38, y: 20, w: 6, h: 6, c: '#f0d9b5' },
    { x: 50, y: 20, w: 6, h: 6, c: '#f0d9b5' },
    { x: 2, y: 26, w: 58, h: 2, c: '#25715f' },
    // shop door and lit window
    { x: 22, y: 42, w: 20, h: 18, c: '#8a5a3a' },
    { x: 22, y: 42, w: 20, h: 2, c: '#a97c4e' },
    { x: 38, y: 50, w: 2, h: 2, c: '#e0a43a' },
    { x: 8, y: 34, w: 10, h: 10, c: '#5a4a3e' },
    { x: 9, y: 35, w: 8, h: 8, c: '#e8c76a' },
    { x: 46, y: 34, w: 8, h: 10, c: '#5a4a3e' },
    { x: 47, y: 35, w: 6, h: 8, c: '#e8c76a' },
    // pavement and kerb
    { x: 0, y: 60, w: 160, h: 32, c: '#d9c7a4' },
    { x: 0, y: 60, w: 160, h: 2, c: '#c2ab84' },
    { x: 0, y: 70, w: 160, h: 1, c: '#cdb894' },
    { x: 0, y: 80, w: 160, h: 1, c: '#cdb894' },
    { x: 20, y: 62, w: 1, h: 8, c: '#cdb894' },
    { x: 60, y: 62, w: 1, h: 8, c: '#cdb894' },
    { x: 100, y: 62, w: 1, h: 8, c: '#cdb894' },
    { x: 140, y: 62, w: 1, h: 8, c: '#cdb894' },
    { x: 40, y: 71, w: 1, h: 9, c: '#cdb894' },
    { x: 80, y: 71, w: 1, h: 9, c: '#cdb894' },
    { x: 120, y: 71, w: 1, h: 9, c: '#cdb894' },
    { x: 0, y: 92, w: 160, h: 2, c: '#a8967a' },
    { x: 0, y: 94, w: 160, h: 6, c: '#b7a68a' },
    // street lamp
    { x: 78, y: 34, w: 3, h: 26, c: '#5a4a3e' },
    { x: 78, y: 32, w: 12, h: 2, c: '#5a4a3e' },
    { x: 86, y: 26, w: 9, h: 7, c: '#e8c76a' },
    { x: 88, y: 24, w: 5, h: 2, c: '#f2d98a' },
    { x: 84, y: 33, w: 13, h: 3, c: '#f6e6a8' },
    // vegetable stall for the market
    { x: 100, y: 50, w: 40, h: 4, c: '#a97c4e' },
    { x: 100, y: 54, w: 2, h: 14, c: '#8a5a3a' },
    { x: 138, y: 54, w: 2, h: 14, c: '#8a5a3a' },
    { x: 104, y: 42, w: 12, h: 8, c: '#c98b4b' },
    { x: 105, y: 43, w: 3, h: 3, c: '#4f7d4a' },
    { x: 109, y: 43, w: 3, h: 3, c: '#e0a43a' },
    { x: 113, y: 44, w: 2, h: 2, c: '#b0603f' },
    { x: 118, y: 44, w: 10, h: 6, c: '#c98b4b' },
    { x: 119, y: 45, w: 3, h: 3, c: '#b0603f' },
    { x: 123, y: 45, w: 3, h: 3, c: '#4f7d4a' },
    { x: 130, y: 43, w: 8, h: 7, c: '#c98b4b' },
    { x: 131, y: 44, w: 3, h: 3, c: '#e0a43a' },
    { x: 135, y: 45, w: 2, h: 2, c: '#4f7d4a' },
    // crates on the ground
    { x: 104, y: 58, w: 10, h: 8, c: '#b98d5f' },
    { x: 105, y: 59, w: 8, h: 1, c: '#8a5a3a' },
    { x: 116, y: 60, w: 9, h: 6, c: '#b98d5f' },
    { x: 117, y: 61, w: 7, h: 1, c: '#8a5a3a' },
    // ground detail: contact shadows, a drain, a pot by the shop door
    { x: 100, y: 58, w: 42, h: 2, c: '#c2ab84' },
    { x: 34, y: 88, w: 34, h: 2, c: '#c2ab84' },
    { x: 66, y: 84, w: 8, h: 3, c: '#b9a888' },
    { x: 66, y: 84, w: 8, h: 1, c: '#a8967a' },
    { x: 12, y: 52, w: 8, h: 8, c: '#b0603f' },
    { x: 11, y: 49, w: 10, h: 4, c: '#4f7d4a' },
    { x: 13, y: 46, w: 6, h: 3, c: '#6a9a5e' },
    { x: 92, y: 62, w: 3, h: 3, c: '#c2ab84' },
    // a neighbour standing further down the street
    { x: 122, y: 70, w: 3, h: 6, c: '#4a3a34' },
    { x: 121, y: 68, w: 5, h: 5, c: '#c68c5c' },
];

export default R;
