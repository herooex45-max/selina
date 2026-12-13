// Situation grammar: who x what x where. Every situation is generated from these
// three axes rather than written by hand, so the set grows by adding a row, not a
// page. Each situation offers exactly two choices, and each choice declares the
// tone its reaction is spoken in, plus the change it makes to the room.
import type { Tone } from './tones';

export type Place = 'door' | 'street' | 'market' | 'kitchen' | 'roof' | 'bedroom' | 'study';
export type Effect = 'door-open' | 'door-shut' | 'gift-on' | 'gift-off' | 'cat-here' | 'cat-gone' | 'none';

export type Option = { label: string; tone: Tone; reaction: string; effect: Effect };
export type Situation = {
    id: string;
    place: Place;
    who: string;
    setup: string;
    options: [Option, Option];
};

type Actor = { id: string; name: string; places: Place[]; cat?: boolean; f?: boolean };

const ACTORS: Actor[] = [
    { id: 'nadia', name: 'طنط نادية', f: true, places: ['door', 'street', 'roof', 'kitchen', 'bedroom', 'study'] },
    { id: 'mohamed', name: 'عم محمد', places: ['door', 'street', 'roof', 'bedroom', 'kitchen', 'study'] },
    { id: 'ziad', name: 'زياد', places: ['door', 'street', 'bedroom', 'kitchen', 'study'] },
    { id: 'dina', name: 'دينا', f: true, places: ['door', 'street', 'bedroom', 'kitchen', 'study'] },
    { id: 'youssef', name: 'يوسف', places: ['door', 'street'] },
    { id: 'samir', name: 'عم سمير', places: ['market', 'street'] },
    { id: 'abumahmoud', name: 'أبو محمود', places: ['market', 'street', 'door'] },
    { id: 'stranger', name: 'راجل غريب', places: ['street', 'market', 'door'] },
    { id: 'teta', name: 'الست أمينة', f: true, places: ['door', 'street', 'roof'] },
    { id: 'delivery', name: 'ولد الطلبات', places: ['door'] },
    { id: 'bentgiran', name: 'بنت الجيران', f: true, places: ['door', 'street'] },
    { id: 'cat', name: 'القطة', f: true, places: ['door', 'kitchen'], cat: true },
];

type Deed = {
    id: string;
    places: Place[];
    setups: ((who: string) => string)[];
    options: [Option, Option];
};

const DEEDS: Deed[] = [
    {
        id: 'knock',
        places: ['door', 'bedroom'],
        setups: [(w) => `${w} بيخبط على الباب`, (w) => `خبط على الباب، شكله ${w}`, (w) => `${w} واقف على الباب`],
        options: [
            { label: 'افتحيله', tone: 'wmm', reaction: 'أهلاً بيك، اتفضل', effect: 'door-open' },
            { label: 'مش هفتح', tone: 'rfs', reaction: 'معلش، مش دلوقتي', effect: 'door-shut' },
        ],
    },
    {
        id: 'gift',
        places: ['door'],
        setups: [(w) => `${w} جاي بهدية`, (w) => `${w} ماسك حاجة وبيقول دي ليكي`, (w) => `${w} جاي ومعاه علبة`],
        options: [
            { label: 'خديها', tone: 'plw', reaction: 'يا سلام، ده كلام جميل', effect: 'gift-on' },
            { label: 'مش هاخدها', tone: 'rfs', reaction: 'معلش، مش هقدر آخدها', effect: 'gift-off' },
        ],
    },
    {
        id: 'ask',
        places: ['door', 'street', 'bedroom', 'kitchen', 'study'],
        setups: [(w) => `${w} عايز حاجة منك`, (w) => `${w} بيطلب منك طلب`, (w) => `${w} جاي يسألك على حاجة`],
        options: [
            { label: 'ساعديه', tone: 'wmt', reaction: 'أنا موجودة لو محتاج حاجة', effect: 'none' },
            { label: 'مش فاضية', tone: 'rff', reaction: 'معلش، مش هقدر', effect: 'none' },
        ],
    },
    {
        id: 'dropped',
        places: ['street', 'market'],
        setups: [(w) => `${w} وقع منه حاجة`, (w) => `${w} سايب حاجة على الأرض`, (w) => `${w} مش واخد باله إن حاجة وقعت`],
        options: [
            { label: 'نبهيه', tone: 'wmt', reaction: 'استنى، حاجة وقعت منك', effect: 'none' },
            { label: 'سيبيه', tone: 'bor', reaction: 'مش شغلتي، خلاص', effect: 'none' },
        ],
    },
    {
        id: 'argue',
        places: ['street', 'market', 'door'],
        setups: [(w) => `${w} بيتخانق معاك`, (w) => `${w} زعّل نفسه من كلامك`, (w) => `${w} بيتكلم بصوت عالي`],
        options: [
            { label: 'اهدّي', tone: 'aps', reaction: 'معلش، أنا آسفة', effect: 'none' },
            { label: 'سيبيه', tone: 'ant', reaction: 'مش هرد عليك، خلاص', effect: 'none' },
        ],
    },
    {
        id: 'invite',
        places: ['door', 'street', 'roof', 'bedroom', 'study'],
        setups: [(w) => `${w} بيعزمك على حاجة`, (w) => `${w} بيقولك تعالى معانا`, (w) => `${w} عازمك على قعدة`],
        options: [
            { label: 'روحي', tone: 'exc', reaction: 'أنا جاية، استنى شوية', effect: 'none' },
            { label: 'اعتذري', tone: 'aps', reaction: 'معلش، مش هقدر أجي', effect: 'none' },
        ],
    },
    {
        id: 'complain',
        places: ['door', 'street', 'roof', 'bedroom', 'kitchen', 'study'],
        setups: [(w) => `${w} جاي يشتكي من حاجة`, (w) => `${w} عمال يتنهد ويحكي`, (w) => `${w} زهقان وعايز يفضفض`],
        options: [
            { label: 'اسمعيه', tone: 'wmt', reaction: 'أنا سامعاك، كمّل', effect: 'none' },
            { label: 'اقطعي', tone: 'rfs', reaction: 'معلش، مش دلوقتي', effect: 'none' },
        ],
    },
    {
        id: 'offer',
        places: ['kitchen', 'roof', 'street', 'study'],
        setups: [(w) => `${w} عايز يساعدك`, (w) => `${w} بيقولك أساعدك`, (w) => `${w} مدّ إيده يساعد`],
        options: [
            { label: 'خدي المساعدة', tone: 'plq', reaction: 'تسلم إيدك، ده تمام', effect: 'none' },
            { label: 'رفضي بلطف', tone: 'rfs', reaction: 'معلش، أنا هعملها لوحدي', effect: 'none' },
        ],
    },
    {
        id: 'favour',
        places: ['door', 'street', 'kitchen', 'study'],
        setups: [(w) => `${w} طالب منك خدمة`, (w) => `${w} بيقولك محتاجك في حاجة`, (w) => `${w} عايز منك معروف`],
        options: [
            { label: 'اعمليها', tone: 'wmt', reaction: 'طيب، أنا هعملها', effect: 'none' },
            { label: 'اعتذري', tone: 'aps', reaction: 'سامحني، مش هقدر', effect: 'none' },
        ],
    },
    {
        id: 'news',
        places: ['door', 'street', 'market', 'roof'],
        setups: [(w) => `${w} جاي يقولك خبر`, (w) => `${w} بيقولك سمعتي الخبر`, (w) => `${w} جاي بحكاية جديدة`],
        options: [
            { label: 'اسمعيه', tone: 'sus', reaction: 'إيه ده، إيه اللي حصل', effect: 'none' },
            { label: 'مش دلوقتي', tone: 'rfs', reaction: 'معلش، مش دلوقتي', effect: 'none' },
        ],
    },
    {
        id: 'sell',
        places: ['door', 'street', 'market'],
        setups: [(w) => `${w} عايز يشتري منك حاجة`, (w) => `${w} بيقولك بتبيعي ده`, (w) => `${w} سأل على حاجة عندك`],
        options: [
            { label: 'بيعي', tone: 'pls', reaction: 'خد، أنا موافقة', effect: 'none' },
            { label: 'رفضي', tone: 'rff', reaction: 'لأ، مش هبيع', effect: 'none' },
        ],
    },
    {
        id: 'about',
        places: ['door', 'street', 'market', 'roof', 'bedroom', 'study'],
        setups: [(w) => `${w} بيسأل عليك`, (w) => `${w} بيسأل فين سلينا`, (w) => `${w} بيدوّر عليك`],
        options: [
            { label: 'ردي', tone: 'wmm', reaction: 'أنا هنا، خير', effect: 'none' },
            { label: 'اسكتي', tone: 'anc', reaction: 'مش عايزة أتكلم', effect: 'none' },
        ],
    },
    {
        id: 'catfood',
        places: ['kitchen', 'door', 'bedroom'],
        setups: [() => 'القطة عمالة تاكل من أكل البيت', () => 'القطة دخلت على الأكل تاني', () => 'القطة شمّت الأكل وجت تجري'],
        options: [
            { label: 'زعقي عليها', tone: 'anl', reaction: 'إيه ده تاني', effect: 'cat-gone' },
            { label: 'سامحيها', tone: 'wmm', reaction: 'خلاص، خدي حتة صغيرة', effect: 'cat-here' },
        ],
    },
];


// The neighbours are men and women both, and Arabic agrees the verb with the
// speaker. A fixed masculine verb reads wrong for نادية or بنت الجيران, so the
// line is turned feminine at build time rather than written twice.
const FEM: [RegExp, string][] = [
    [/^خبط/, 'خبطت'], [/سأل على/g, 'سألت على'], [/ويحكي/g, 'وتحكي'], [/وقع منه/g, 'وقعت منها'], [/سايب /g, 'سايبة '],
    [/واخد باله/g, 'واخدة بالها'], [/بيتخانق/g, 'بتتخانق'], [/بيتكلم/g, 'بتتكلم'],
    [/زعّل نفسه/g, 'زعّلت نفسها'], [/بيشتكي/g, 'بتشتكي'], [/بيحب/g, 'بتحب'],
    [/وبيقول/g, 'وبتقول'], [/ومعاه/g, 'ومعاها'], [/بيقول /g, 'بتقول '],
    [/\bخبط\b/g, 'خبطت'], [/\bمعاه\b/g, 'معاها'], [/\bإيده\b/g, 'إيدها'],
    [/\bعنده\b/g, 'عندها'], [/\bمنه\b/g, 'منها'],
    [/بيخبط/g, 'بتخبط'], [/بيقولك/g, 'بتقولك'], [/بيعزمك/g, 'بتعزمك'],
    [/بيسأل/g, 'بتسأل'], [/بيدوّر/g, 'بتدوّر'], [/بيطلب/g, 'بتطلب'],
    [/مدّ إيده/g, 'مدّت إيدها'], [/شكله/g, 'شكلها'],
    [/\bجاي\b/g, 'جاية'], [/جاي/g, 'جاية'],
    [/\bواقف\b/g, 'واقفة'], [/واقف/g, 'واقفة'],
    [/\bعايز\b/g, 'عايزة'], [/عايز/g, 'عايزة'],
    [/\bعمال\b/g, 'عمالة'], [/عمال/g, 'عمالة'],
    [/\bماسك\b/g, 'ماسكة'], [/ماسك/g, 'ماسكة'],
    [/\bطالب\b/g, 'طالبة'], [/طالب/g, 'طالبة'],
    [/\bزهقان\b/g, 'زهقانة'], [/زهقان/g, 'زهقانة'],
    [/\bسأل\b/g, 'سألت'],
];

function applyGender(line: string, feminine: boolean): string {
    return feminine ? feminise(line) : line;
}

function feminise(line: string): string {
    let out = line;
    for (const [re, to] of FEM) out = out.replace(re, to);
    // a verb that follows جاية / عايزة / عمالة takes the feminine prefix too
    out = out.replace(/(جاية|عايزة|عمالة|طالبة) ي(\S+)/g, '$1 ت$2');
    return out;
}

function build(): Situation[] {
    const out: Situation[] = [];
    for (const deed of DEEDS) {
        for (const actor of ACTORS) {
            const catDeed = deed.id === 'catfood';
            if (catDeed !== Boolean(actor.cat)) continue;
            for (const place of deed.places) {
                if (!actor.places.includes(place)) continue;
                deed.setups.forEach((setup, vi) => {
                    out.push({
                        id: `${deed.id}:${actor.id}:${place}:${vi}`,
                        place,
                        who: actor.id,
                        setup: applyGender(
                            (place === 'bedroom'
                                ? setup(actor.name).replace('على الباب', 'على باب الأوضة')
                                : setup(actor.name)).replace('سلينا', 'سيلينا'),
                            Boolean(actor.f),
                        ),
                        options: deed.options,
                    });
                });
            }
        }
    }
    return out;
}

export const SITUATIONS: Situation[] = build();

// Walk to a room: pick a situation that belongs there, so the drawing and the
// words always agree about where she is standing.
export function situationIn(places: Place[], lastId: string | null): Situation {
    const pool = SITUATIONS.filter((s) => places.includes(s.place) && s.id !== lastId);
    const use = pool.length ? pool : SITUATIONS;
    return use[Math.floor(Math.random() * use.length)];
}

export function nextSituation(lastId: string | null): Situation {
    const pool = lastId ? SITUATIONS.filter((s) => s.id !== lastId) : SITUATIONS;
    return pool[Math.floor(Math.random() * pool.length)];
}
