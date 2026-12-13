// Things in each room you can tap, in the same 160x100 space as the drawings.
// Every spot answers in her own voice with a line she already has: the object
// lines from the old build where they exist (window, curtains, rug, jars, pots),
// and her "hands off my things" pool for the rest. No new words are invented for
// a clip; a spot only ever plays a recording that already exists.
import type { SceneName } from './scenes';

export type Spot = { n: string; x: number; y: number; w: number; h: number; ids: string[]; act?: 'book' | 'lamp' | 'radio' };

// her things: "سيب حاجتي في حالها", "متحركش حاجة مش بتاعتك" and the rest
const THINGS = ['q01', 'q02', 'q03', 'q04', 'q05', 'q06', 'q07', 'q08', 'q09', 'q10'];
const WINDOW = ['v32', 'v33', 'v34'];
const CURTAIN = ['v35'];
const RUG = ['v24', 'v25', 'v27'];
const JAR = ['v29'];
const POTS = ['v31'];

export const SPOTS: Record<SceneName, Spot[]> = {
    room: [
        { n: 'الشباك', x: 12, y: 4, w: 40, h: 26, ids: WINDOW },
        { n: 'الستارة', x: 4, y: 2, w: 12, h: 32, ids: CURTAIN },
        { n: 'الستارة', x: 50, y: 2, w: 12, h: 32, ids: CURTAIN },
        { n: 'الصورة', x: 72, y: 8, w: 32, h: 20, ids: THINGS },
        { n: 'الصورة الصغيرة', x: 116, y: 32, w: 18, h: 11, ids: THINGS },
        { n: 'الرف', x: 108, y: 14, w: 36, h: 16, ids: THINGS },
        { n: 'الكنبة', x: 66, y: 44, w: 68, h: 28, ids: THINGS },
        { n: 'الزرعة', x: 14, y: 50, w: 18, h: 16, ids: THINGS },
        { n: 'السجادة', x: 28, y: 76, w: 92, h: 14, ids: RUG },
        { n: 'الباب', x: 142, y: 16, w: 18, h: 48, ids: THINGS },
        { n: 'المذياع', x: 114, y: 10, w: 18, h: 15, ids: ['v21', 'v22', 'k04'], act: 'radio' },
        { n: 'اللمبة', x: 131, y: 44, w: 14, h: 10, ids: ['v20', 'v21'], act: 'lamp' },
        { n: 'كتاب الذكريات', x: 86, y: 71, w: 17, h: 10, ids: [], act: 'book' },
    ],
    bedroom: [
        { n: 'الشباك', x: 12, y: 6, w: 40, h: 26, ids: WINDOW },
        { n: 'الستارة', x: 6, y: 4, w: 8, h: 30, ids: CURTAIN },
        { n: 'الستارة', x: 51, y: 4, w: 8, h: 30, ids: CURTAIN },
        { n: 'الصورة', x: 66, y: 10, w: 26, h: 18, ids: THINGS },
        { n: 'الرف', x: 100, y: 11, w: 34, h: 11, ids: THINGS },
        { n: 'السرير', x: 74, y: 52, w: 86, h: 26, ids: THINGS },
        { n: 'التسريحة', x: 7, y: 42, w: 18, h: 20, ids: THINGS },
        { n: 'السجادة', x: 28, y: 78, w: 96, h: 14, ids: RUG },
    ],
    kitchen: [
        { n: 'الشباك', x: 12, y: 6, w: 34, h: 24, ids: WINDOW },
        { n: 'الدولاب', x: 54, y: 12, w: 40, h: 26, ids: THINGS },
        { n: 'البرطمانات', x: 100, y: 11, w: 46, h: 12, ids: JAR },
        { n: 'الطربيزة', x: 6, y: 56, w: 148, h: 20, ids: THINGS },
        { n: 'الكنكة', x: 76, y: 44, w: 14, h: 12, ids: THINGS },
        { n: 'الخيشة', x: 12, y: 78, w: 16, h: 14, ids: THINGS },
        { n: 'الكرسي', x: 118, y: 76, w: 24, h: 17, ids: THINGS },
    ],
    study: [
        { n: 'لوحة الحيط', x: 86, y: 8, w: 58, h: 32, ids: THINGS },
        { n: 'المكتب', x: 66, y: 58, w: 90, h: 20, ids: THINGS },
        { n: 'النور', x: 71, y: 38, w: 18, h: 14, ids: THINGS },
        { n: 'الكتب', x: 92, y: 52, w: 42, h: 8, ids: THINGS },
        { n: 'الكرسي', x: 94, y: 64, w: 24, h: 26, ids: THINGS },
        { n: 'كتب الأرض', x: 12, y: 70, w: 22, h: 20, ids: THINGS },
    ],
    street: [
        { n: 'الشمسية', x: 2, y: 20, w: 58, h: 8, ids: THINGS },
        { n: 'باب الدكان', x: 22, y: 42, w: 20, h: 18, ids: THINGS },
        { n: 'شباك الدكان', x: 8, y: 34, w: 10, h: 10, ids: THINGS },
        { n: 'عمود النور', x: 78, y: 24, w: 17, h: 36, ids: THINGS },
        { n: 'الطربيزة', x: 100, y: 42, w: 40, h: 26, ids: THINGS },
        { n: 'الأقفاص', x: 104, y: 58, w: 21, h: 8, ids: THINGS },
        { n: 'القلة', x: 11, y: 46, w: 10, h: 14, ids: POTS },
    ],
};

// Other people standing in the world. They are not her: each one plays their own
// recording and the bubble carries their name, never words written for them.
export type Person = { name: string; x: number; feet: number; ids: string[]; skin: string; cloth: string; scarf: string };

export const PEOPLE: Record<SceneName, Person[]> = {
    room: [], bedroom: [], kitchen: [], study: [],
    street: [
        { name: 'طنط نادية', x: 100, feet: 90, ids: ['c06l01', 'c06l02', 'c06l03'], skin: '#c68c5c', cloth: '#8a4a8c', scarf: '#3a2a44' },
        { name: 'مؤمن', x: 12, feet: 90, ids: ['g01l01', 'g01l02', 'g01l03'], skin: '#b57a4c', cloth: '#6a8ac4', scarf: '#2a1d18' },
        { name: 'أم حنفي', x: 34, feet: 90, ids: ['c02l01', 'c02l02', 'c02l03'], skin: '#c68c5c', cloth: '#7a4a8c', scarf: '#3a2a44' },
        { name: 'عم لطفي', x: 130, feet: 90, ids: ['c15l01', 'c15l02', 'c15l03'], skin: '#a9714a', cloth: '#5a4a3a', scarf: '#241a16' },
        { name: 'عم سمير', x: 96, feet: 74, ids: ['c07l01', 'c07l02', 'c07l03'], skin: '#b57a4c', cloth: '#3f7a5a', scarf: '#241a16' },
    ],
};
