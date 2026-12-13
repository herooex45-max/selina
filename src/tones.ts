// The tone library. Every recorded line belongs to one tone, and every choice a
// situation offers declares the tone it wants. A situation never carries its own
// audio: the words come from the tone library, so a thousand situations need
// hundreds of recordings, not thousands.
export type Tone =
    | 'plw' | 'pls' | 'plq'
    | 'anc' | 'anl' | 'ant'
    | 'rff' | 'rfs'
    | 'slt' | 'slk'
    | 'sus' | 'sul'
    | 'lgr' | 'lgt'
    | 'aps' | 'ape'
    | 'wmt' | 'wmm'
    | 'tea' | 'bor' | 'pro' | 'wor' | 'exc' | 'fla';

export const TONE_INSTRUCTION: Record<Tone, string> = {
    plw: 'Egyptian Arabic colloquial, young woman around 20, warm, pleased, soft and affectionate, genuinely happy. Short, natural, no formal diction.',
    pls: 'same voice, pleased and a little smug, satisfied with herself, a smile she is trying to hide.',
    plq: 'same voice, quietly happy, small smile, low volume, close to the mic.',
    anc: 'same voice, cold irritation, flat and clipped, no shouting.',
    anl: 'same voice, loud and indignant, close to shouting, still not hateful.',
    ant: 'same voice, worn out and irritated, a sigh behind the words.',
    rff: 'same voice, firm and clear, saying no without cruelty, steady.',
    rfs: 'same voice, a gentle no, sorry to be saying it.',
    slt: 'same voice, teasing and playful, enjoying herself.',
    slk: 'same voice, dry and knowing, amused, unhurried.',
    sus: 'same voice, caught off guard, small startled reaction.',
    sul: 'same voice, loud startled exclamation, eyebrows up.',
    lgr: 'same voice, actually laughing, warm and loose, breathless.',
    lgt: 'same voice, laughing through exhaustion.',
    aps: 'same voice, soft and sorry, sincere, a little small.',
    ape: 'same voice, embarrassed and flustered, apologising too fast.',
    wmt: 'same voice, tender and soft, speaking to someone she loves.',
    wmm: 'same voice, caring and motherly, fussing over someone.',
    tea: 'same voice, light affectionate mockery, laughing at him but fond.',
    bor: 'same voice, flat and unimpressed, no energy in it.',
    pro: 'same voice, proud of herself, chin up, pleased with what she did.',
    wor: 'same voice, anxious and uncertain, asking more than telling.',
    exc: 'same voice, eager and quick, bright, leaning forward.',
    fla: 'same voice, neutral and matter-of-fact, no colour in it.',
};

// Her face answers the choice, so a pick is felt and not only heard.
export type Mood = 'neutral' | 'happy' | 'annoyed' | 'sad';
export const MOOD_FOR: Record<Tone, Mood> = {
    plw: 'happy', pls: 'happy', plq: 'happy',
    anc: 'annoyed', anl: 'annoyed', ant: 'annoyed',
    rff: 'annoyed', rfs: 'neutral',
    slt: 'sad', slk: 'sad',
    sus: 'annoyed', sul: 'sad',
    lgr: 'happy', lgt: 'happy',
    aps: 'sad', ape: 'sad',
    wmt: 'happy', wmm: 'happy',
    tea: 'neutral', bor: 'neutral', pro: 'happy', wor: 'sad', exc: 'happy', fla: 'neutral',
};
