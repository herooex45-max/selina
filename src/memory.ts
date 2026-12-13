// What she remembers: a small record of what actually happened in the street, kept
// on this device only. No network, no name, no number, nothing identifying.
// It is capped so it cannot grow forever, and an empty record means she says nothing.
export type Fact = { n: number; at: string };
export type Mem = {
    visits: number;      // a running total: it keeps counting even when old entries drop
    last: string;        // when this visit started
    prev: string;        // the visit before this one, empty on a first visit
    facts: Record<string, Fact>;
    recent: { k: string; at: string }[];
};

const KEY = 'bn-mem-v1';
const MAX_FACTS = 8;
const MAX_RECENT = 6;

export function loadMem(): Mem {
    const empty: Mem = { visits: 0, last: '', prev: '', facts: {}, recent: [] };
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return empty;
        const m = JSON.parse(raw) as Partial<Mem>;
        return {
            visits: typeof m.visits === 'number' ? m.visits : 0,
            last: typeof m.last === 'string' ? m.last : '',
            prev: typeof m.prev === 'string' ? m.prev : '',
            facts: m.facts && typeof m.facts === 'object' ? m.facts : {},
            recent: Array.isArray(m.recent) ? m.recent.slice(0, MAX_RECENT) : [],
        };
    } catch { return empty; }
}

export function saveMem(m: Mem): void {
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* private mode: nothing kept */ }
}

// One visit: count it, and keep the last few things, oldest dropped first.
export function noteVisit(m: Mem): Mem {
    const now = new Date().toISOString();
    // the date that was "last" until now becomes the previous visit, so nothing can
    // mistake this visit for the one before it
    return saveAnd({ ...m, visits: m.visits + 1, last: now, prev: m.last });
}

export function note(m: Mem, k: string): Mem {
    const now = new Date().toISOString();
    const facts = { ...m.facts };
    const f = facts[k] ?? { n: 0, at: now };
    facts[k] = { n: f.n + 1, at: now };
    // keep it small: the newest few facts only
    const keys = Object.keys(facts).sort((a, b) => (facts[a].at < facts[b].at ? 1 : -1));
    for (const old of keys.slice(MAX_FACTS)) delete facts[old];
    const recent = [{ k, at: now }, ...m.recent].slice(0, MAX_RECENT);
    return saveAnd({ ...m, facts, recent });
}

function saveAnd(m: Mem): Mem {
    saveMem(m);
    return m;
}

// The one line she opens with, built only from what is really in the record.
// It never claims a duration: the record holds when something happened, not how long.
export function callbackLine(m: Mem): string | null {
    const newest = m.recent[0];
    if (newest) {
        const times = m.facts[newest.k]?.n ?? 1;
        const again = times > 1 ? ' تاني' : '';
        return 'فاكرة إنك ' + newest.k + again + ' آخر مرة كنا مع بعض.';
    }
    if (m.visits > 1) return 'دي زيارتك رقم ' + m.visits + ' لسيلينا.';
    return null;
}
