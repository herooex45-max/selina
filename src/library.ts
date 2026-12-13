// The clip library. Two pools that never mix:
//   CLIPS - the tone library, one line per emotion, used by the choices.
//   TAP   - her original tap lines from the old build, words unchanged.
// The bubble always shows the words of the clip that actually played.
import { CLIP_DATA, TAP_DATA } from './clipdata';
import { POOL, TAP_IDS, TEXT } from './voicemap';
import type { Tone } from './tones';

export type Clip = { id: string; tone: Tone; text: string; data: string };
export type TapClip = { id: string; text: string; data: string };

export const CLIPS: Clip[] = [
    { id: 'an01', tone: 'anl', text: 'إيه ده تاني', data: CLIP_DATA.an01 },
    { id: 'an02', tone: 'ant', text: 'خلاص، صبري خلص', data: CLIP_DATA.an02 },
    { id: 'an03', tone: 'anc', text: 'أنا مش فاضية لكلام فاضي', data: CLIP_DATA.an03 },
    { id: 'an04', tone: 'anc', text: 'بلاش الحركات دي معايا', data: CLIP_DATA.an04 },
    { id: 'an05', tone: 'ant', text: 'كفاية كده، بجد', data: CLIP_DATA.an05 },
    { id: 'an06', tone: 'anc', text: 'إنت مش شايف إني مش طايقة', data: CLIP_DATA.an06 },
    { id: 'an07', tone: 'anl', text: 'لأ خلاص، ده كتير', data: CLIP_DATA.an07 },
    { id: 'an08', tone: 'ant', text: 'أنا زهقت من الحكاية دي', data: CLIP_DATA.an08 },
    { id: 'an09', tone: 'anc', text: 'مش هسمح بكده تاني', data: CLIP_DATA.an09 },
    { id: 'an10', tone: 'anl', text: 'إيه الهبل ده كله', data: CLIP_DATA.an10 },
    { id: 'an11', tone: 'anl', text: 'والله لو كمّلت هزعق', data: CLIP_DATA.an11 },
    { id: 'an12', tone: 'anc', text: 'أنا مش مضطرة أسمع ده', data: CLIP_DATA.an12 },
    { id: 'an13', tone: 'anc', text: 'قولّي إنت عايز إيه بالظبط', data: CLIP_DATA.an13 },
    { id: 'an14', tone: 'ant', text: 'ده مش وقته خالص', data: CLIP_DATA.an14 },
    { id: 'an15', tone: 'ant', text: 'سيبني في حالي، معلش', data: CLIP_DATA.an15 },
    { id: 'an16', tone: 'ant', text: 'أوف، تاني بقى', data: CLIP_DATA.an16 },
    { id: 'pl01', tone: 'plw', text: 'يا سلام، ده كلام جميل', data: CLIP_DATA.pl01 },
    { id: 'pl02', tone: 'plq', text: 'أخيراً حاجة تفرّح', data: CLIP_DATA.pl02 },
    { id: 'pl03', tone: 'plq', text: 'أنا مبسوطة النهاردة، بجد', data: CLIP_DATA.pl03 },
    { id: 'pl04', tone: 'plw', text: 'حلو أوي، ده عجبني', data: CLIP_DATA.pl04 },
    { id: 'pl05', tone: 'plw', text: 'إيه الجمال ده كله، أنا مبسوطة أوي', data: CLIP_DATA.pl05 },
    { id: 'pl06', tone: 'pls', text: 'كده أنا راضية، خلاص', data: CLIP_DATA.pl06 },
    { id: 'pl07', tone: 'plq', text: 'ده أحلى حاجة حصلت النهاردة', data: CLIP_DATA.pl07 },
    { id: 'pl08', tone: 'plq', text: 'تسلم إيدك، ده تمام', data: CLIP_DATA.pl08 },
    { id: 'pl09', tone: 'pls', text: 'أيوه كده، أنا موافقة', data: CLIP_DATA.pl09 },
    { id: 'pl10', tone: 'plw', text: 'فرّحتيني والله', data: CLIP_DATA.pl10 },
    { id: 'wm01', tone: 'wmt', text: 'أهلاً بيك، اتفضل', data: CLIP_DATA.wm01 },
    { id: 'wm02', tone: 'wmt', text: 'نوّرت والله', data: CLIP_DATA.wm02 },
    { id: 'wm03', tone: 'wmm', text: 'خد راحتك، إنت في بيتك', data: CLIP_DATA.wm03 },
    { id: 'wm04', tone: 'wmm', text: 'أنا موجودة لو محتاج حاجة', data: CLIP_DATA.wm04 },
    { id: 'wm05', tone: 'wmt', text: 'إزيك يا حبيبي، عامل إيه', data: CLIP_DATA.wm05 },
    { id: 'wm06', tone: 'wmm', text: 'متكسفش، أنا أهلك', data: CLIP_DATA.wm06 },
    { id: 'wm07', tone: 'wmt', text: 'ربنا يخليك ليا', data: CLIP_DATA.wm07 },
    { id: 'wm08', tone: 'wmt', text: 'تعالى اقعد جنبي شوية', data: CLIP_DATA.wm08 },
    { id: 'wm09', tone: 'wmt', text: 'أنا بحب الكلام ده أوي', data: CLIP_DATA.wm09 },
    { id: 'wm10', tone: 'wmt', text: 'وحشتني والله', data: CLIP_DATA.wm10 },
    { id: 'wm11', tone: 'wmm', text: 'خد الشاي ده، سخّن قلبك', data: CLIP_DATA.wm11 },
    { id: 'wm12', tone: 'wmt', text: 'إنت غالي عندي، متنساش', data: CLIP_DATA.wm12 },
    { id: 'wm13', tone: 'wmm', text: 'طيب أنا هعملك حاجة حلوة', data: CLIP_DATA.wm13 },
    { id: 'wm14', tone: 'wmt', text: 'خليك، لسه بدري', data: CLIP_DATA.wm14 },
    { id: 'wm15', tone: 'wmt', text: 'أنا سامعاك، كمّل', data: CLIP_DATA.wm15 },
    { id: 'wm16', tone: 'wmm', text: 'سلّم على أمك', data: CLIP_DATA.wm16 },
];

export const TAP: TapClip[] = [
    { id: 'v01', text: 'إيه يا عم، إيدك تقيلة ليه؟', data: TAP_DATA.v01 },
    { id: 'v02', text: 'بص بعينك يا حبيبي، ممنوع اللمس', data: TAP_DATA.v02 },
    { id: 'v03', text: 'أنا مش زرار يا لمبي', data: TAP_DATA.v03 },
    { id: 'v04', text: 'إنت فاضي كده على طول ولا إيه؟', data: TAP_DATA.v04 },
    { id: 'v05', text: 'لا لا، لحظة، إنت بتعمل إيه؟', data: TAP_DATA.v05 },
    { id: 'v06', text: 'بقولك إيه، ابعد إيدك أحسن لك', data: TAP_DATA.v06 },
    { id: 'v07', text: 'تاني؟ إنت عندك صبر والله', data: TAP_DATA.v07 },
    { id: 'v08', text: 'أنا مش لعبة تتسلى بيها', data: TAP_DATA.v08 },
    { id: 'v09', text: 'كل شوية تلمسني، إنت مالك؟', data: TAP_DATA.v09 },
    { id: 'v10', text: 'خلاص، صبري بخلص', data: TAP_DATA.v10 },
    { id: 'v11', text: 'والنبي لو لمستني تاني هزعق', data: TAP_DATA.v11 },
    { id: 'v12', text: 'إنت مش شايف إني مش طايقة؟', data: TAP_DATA.v12 },
    { id: 'v13', text: 'أنا هقوم أمشي وأسيبك لوحدك', data: TAP_DATA.v13 },
    { id: 'v14', text: 'كفاية! إنت آخر مرة تقرب مني', data: TAP_DATA.v14 },
    { id: 'v15', text: 'هعد لحد عشرة وبعدين تشوف', data: TAP_DATA.v15 },
    { id: 'v16', text: 'يا راجل بطل هزار بايخ', data: TAP_DATA.v16 },
    { id: 'v17', text: 'هزعق فيك الدار كلها', data: TAP_DATA.v17 },
];

// Never the same clip twice in a row, and prefer the ones that have played least
// in this session, so a tone with a few lines does not loop audibly.
const played: Record<string, number> = {};

function pick<T extends { id: string }>(pool: T[], lastId: string | null): T | null {
    if (!pool.length) return null;
    const fresh = pool.filter((c) => c.id !== lastId);
    const use = fresh.length ? fresh : pool;
    const weight = (c: T) => (played[c.id] ?? 0) + (c.id === lastId ? 99 : 0);
    const best = Math.min(...use.map(weight));
    const cands = use.filter((c) => weight(c) === best);
    const chosen = cands[Math.floor(Math.random() * cands.length)];
    played[chosen.id] = (played[chosen.id] ?? 0) + 1;
    return chosen;
}

export function clipFor(tone: Tone, lastId: string | null): Clip | null {
    return pick(CLIPS.filter((c) => c.tone === tone), lastId);
}

export function tapClip(lastId: string | null): TapClip | null {
    return pick(TAP, lastId);
}

export function tonesWithClips(): Tone[] {
    return Array.from(new Set(CLIPS.map((c) => c.tone)));
}

// ---- the full library -------------------------------------------------------
// Recordings that already sit next to the published page are loaded from disk
// when they are first needed, so the page stays small and every line she owns is
// reachable. The hosted File preview has no side-car files, so there only the
// embedded clips play and the rest fall back to their words.
const HOSTED = typeof location !== 'undefined' && !location.hostname.includes('instinctusercontent');

function srcFor(id: string): string | null {
    if (CLIP_DATA[id]) return CLIP_DATA[id];
    if (TAP_DATA[id]) return TAP_DATA[id];
    return HOSTED ? 'audio/' + id + '.mp3' : null;
}

function embeddedOnly(id: string): boolean {
    return Boolean(CLIP_DATA[id] || TAP_DATA[id]);
}

function pickId(ids: string[], lastId: string | null): string | null {
    // On the hosted preview only the clips baked into the page exist, so the pool
    // narrows to those instead of going silent.
    const avail = HOSTED ? ids : ids.filter(embeddedOnly);
    const use = avail.filter((id) => id !== lastId && srcFor(id));
    const from = use.length ? use : avail.filter((id) => srcFor(id));
    if (!from.length) return null;
    return from[Math.floor(Math.random() * from.length)];
}

export function voiceFor(tone: Tone, lastId: string | null): Clip | null {
    const id = pickId(POOL[tone] ?? [], lastId);
    if (!id) return null;
    return { id, tone, text: TEXT[id] ?? '', data: srcFor(id) as string };
}

export function tapVoice(lastId: string | null): TapClip | null {
    const id = pickId(TAP_IDS, lastId);
    if (!id) return null;
    return { id, text: TEXT[id] ?? '', data: srcFor(id) as string };
}

export function librarySize(): { tones: number; tap: number } {
    return { tones: Object.values(POOL).reduce((n, ids) => n + ids.length, 0), tap: TAP_IDS.length };
}

// Play a line by id from a pool. Used by the tap spots and by being picked up:
// only recordings that exist are ever chosen, so a tap cannot land on silence.
export function clipFrom(ids: string[], lastId: string | null): Clip | TapClip | null {
    const usable = ids.filter((id) => srcFor(id));
    const fresh = usable.filter((id) => id !== lastId);
    const from = fresh.length ? fresh : usable;
    if (!from.length) return null;
    const id = from[Math.floor(Math.random() * from.length)];
    return { id, text: TEXT[id] ?? '', data: srcFor(id) as string };
}
