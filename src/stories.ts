// A scene is not one line and two buttons any more: it is a small tree of beats.
// Her pick plays her own recording, the other person answers in theirs, the scene
// moves to the next beat, and it closes on a real ending.
//
// Nothing here invents words. Her choices are recordings she already has, so the
// button shows exactly what she will say (TEXT[id]). A neighbour's reply comes
// from the slot the old cast file defines for it: 1 greeting, 2-4 chat, 6 happy,
// 7 let-down, 8 goodbye. There is no transcript for those, so their bubble carries
// their name and the sound, never words written for them.
import type { SceneName } from './scenes';

export type Say = { ids: string[]; who?: string; data?: string; text?: string };
export type Choice = { ids: string[]; next: string };
export type Beat = { say?: Say[]; choices?: Choice[]; end?: string };
export type Story = {
    id: string;
    title: string;
    place: SceneName;
    who: string;
    setup: string;
    start: string;
    beats: Record<string, Beat>;
};

export const STORIES: Record<string, Story> = {
    nadia: {
        id: 'nadia', title: 'طنط نادية في الشارع', place: 'street', who: 'طنط نادية',
        setup: 'طنط نادية واقفة عند الطربيزة في الشارع وسلّمت عليكي. عايزة تقعدي معاها شوية.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c06l01'], who: 'طنط نادية' }], choices: [
                { ids: ['wm01'], next: 'b2a' }, { ids: ['t02'], next: 'b2b' }, { ids: ['an13'], next: 'b2c' }] },
            b2a: { say: [{ ids: ['c06l02'], who: 'طنط نادية' }], choices: [{ ids: ['wm13'], next: 'b3' }, { ids: ['t06'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c06l03'], who: 'طنط نادية' }], choices: [{ ids: ['pl04'], next: 'b3' }, { ids: ['k03'], next: 'b3' }] },
            b2c: { say: [{ ids: ['c06l07'], who: 'طنط نادية' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c06l06'], who: 'طنط نادية' }], choices: [{ ids: ['wm08'], next: 'b5' }, { ids: ['pl03'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c06l08'], who: 'طنط نادية' }], end: 'خلصت القصة: نادية سابتك ومشيت، والقعدة اتقفلت.' },
            b5: { say: [{ ids: ['c06l08'], who: 'طنط نادية' }], end: 'خلصت القصة: نادية قعدت معاكي شوية، وبعدين شالت كرسيها ومشيت.' },
        },
    },
    momen: {
        id: 'momen', title: 'مؤمن جاي من بره', place: 'street', who: 'مؤمن',
        setup: 'مؤمن واقف عند باب الدكان، جاي من بره الشارع، وبيدق ويقول إنه جاي يطمن عليكي.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['g01l05'], who: 'مؤمن' }], choices: [
                { ids: ['wm01'], next: 'b2a' }, { ids: ['wm05'], next: 'b2a' }, { ids: ['an13'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['g01l01'], who: 'مؤمن' }], choices: [{ ids: ['wm08'], next: 'b3' }, { ids: ['t07'], next: 'b3' }] },
            b2b: { say: [{ ids: ['g01l07'], who: 'مؤمن' }], choices: [{ ids: ['wm06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['g01l03'], who: 'مؤمن' }], choices: [{ ids: ['wm11'], next: 'b5' }, { ids: ['pl08'], next: 'b5' }] },
            b4c: { say: [{ ids: ['g01l08'], who: 'مؤمن' }], end: 'خلصت القصة: مؤمن شال شنطته ومشي، والزيارة خلصت قبل ما تبدأ.' },
            b5: { say: [{ ids: ['g01l08'], who: 'مؤمن' }], end: 'خلصت القصة: مؤمن قعد شوية، حكى عن الطريق، وبعدين مشي وقال إنه هيرجع تاني.' },
        },
    },
    hanafi: {
        id: 'hanafi', title: 'أم حنفي على الباب', place: 'street', who: 'أم حنفي',
        setup: 'أم حنفي واقفة في الشارع بمكنستها، وبتسأل عليكي وعلى البيت.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c02l01'], who: 'أم حنفي' }], choices: [
                { ids: ['wm01'], next: 'b2a' }, { ids: ['k07'], next: 'b2a' }, { ids: ['v57'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c02l02'], who: 'أم حنفي' }], choices: [{ ids: ['wm04'], next: 'b3' }, { ids: ['pl09'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c02l07'], who: 'أم حنفي' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['an15'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c02l06'], who: 'أم حنفي' }], choices: [{ ids: ['wm13'], next: 'b5' }, { ids: ['w09'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c02l08'], who: 'أم حنفي' }], end: 'خلصت القصة: أم حنفي قالت سلام ورجعت لكنستها، والكلام وقف عند كده.' },
            b5: { say: [{ ids: ['c02l08'], who: 'أم حنفي' }], end: 'خلصت القصة: أم حنفي رجعت لكنستها وهي مبسوطة، وقالت هتعدّي عليكي تاني.' },
        },
    },
    lotfy: {
        id: 'lotfy', title: 'عم لطفي والشاي', place: 'street', who: 'عم لطفي',
        setup: 'عم لطفي واقف جنب دكانه في الشارع، بيسألك شاي ولا قهوة، والقعدة عنده أحلى من أي حاجة.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c15l01'], who: 'عم لطفي' }], choices: [
                { ids: ['k04'], next: 'b2a' }, { ids: ['wm03'], next: 'b2a' }, { ids: ['an14'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c15l02'], who: 'عم لطفي' }], choices: [{ ids: ['pl10'], next: 'b3' }, { ids: ['t16'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c15l07'], who: 'عم لطفي' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v92'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c15l06'], who: 'عم لطفي' }], choices: [{ ids: ['wm07'], next: 'b5' }, { ids: ['h02'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c15l08'], who: 'عم لطفي' }], end: 'خلصت القصة: عم لطفي شال الكوباية ومشي، والقعدة خلصت.' },
            b5: { say: [{ ids: ['c15l08'], who: 'عم لطفي' }], end: 'خلصت القصة: شربتوا الشاي وقعدتوا تحكوا، وبعدين عم لطفي قفل الدكان وقال تصبحي على خير.' },
        },
    },
    samir: {
        id: 'samir', title: 'عم سمير والخضار', place: 'street', who: 'عم سمير',
        setup: 'عم سمير واقف ورا عربية الخضار، بينادي عليكي إن الخضار النهاردة طازة من الغيط.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c07l01'], who: 'عم سمير' }], choices: [
                { ids: ['wm05'], next: 'b2a' }, { ids: ['k03'], next: 'b2a' }, { ids: ['an14'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c07l02'], who: 'عم سمير' }], choices: [{ ids: ['pl09'], next: 'b3' }, { ids: ['wm13'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c07l07'], who: 'عم سمير' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c07l06'], who: 'عم سمير' }], choices: [{ ids: ['wm11'], next: 'b5' }, { ids: ['pl10'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c07l08'], who: 'عم سمير' }], end: 'خلصت القصة: عم سمير لفّ الخضار ورجع لعربيته، وأنتِ دخلتي.' },
            b5: { say: [{ ids: ['c07l08'], who: 'عم سمير' }], end: 'خلصت القصة: خدتي الخضار، وعم سمير قالك سلام يا قمر ورجع ينده على الزباين.' },
        },
    },
    nadia2: {
        id: 'nadia2', title: 'طنط نادية والحكاية', place: 'street', who: 'طنط نادية',
        setup: 'طنط نادية جاية ناحيتك ومعاها حكاية، وواقفة مستنية إنك تسأليها.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c06l01'], who: 'طنط نادية' }], choices: [
                { ids: ['t02'], next: 'b2a' }, { ids: ['wm02'], next: 'b2a' }, { ids: ['an13'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c06l03'], who: 'طنط نادية' }], choices: [{ ids: ['wm15'], next: 'b3' }, { ids: ['pl04'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c06l07'], who: 'طنط نادية' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c06l06'], who: 'طنط نادية' }], choices: [{ ids: ['wm08'], next: 'b5' }, { ids: ['pl03'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c06l08'], who: 'طنط نادية' }], end: 'خلصت القصة: نادية شالت كلامها ومشيت، والحكاية قعدت في نص الشارع.' },
            b5: { say: [{ ids: ['c06l08'], who: 'طنط نادية' }], end: 'خلصت القصة: نادية حكتلك الحكاية لآخرها، وبعدين قالت سلام ورجعت لبيتها.' },
        },
    },
    momen2: {
        id: 'momen2', title: 'مؤمن والهدية', place: 'street', who: 'مؤمن',
        setup: 'مؤمن جاي من بره الشارع ومعاه حاجة ملفوفة في كيس، وبيقول إن أمه بعتها لك.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['g01l05'], who: 'مؤمن' }], choices: [
                { ids: ['wm01'], next: 'b2a' }, { ids: ['wm06'], next: 'b2a' }, { ids: ['v57'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['g01l03'], who: 'مؤمن' }], choices: [{ ids: ['pl10'], next: 'b3' }, { ids: ['wm16'], next: 'b3' }] },
            b2b: { say: [{ ids: ['g01l07'], who: 'مؤمن' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['g01l06'], who: 'مؤمن' }], choices: [{ ids: ['wm10'], next: 'b5' }, { ids: ['wm07'], next: 'b5' }] },
            b4c: { say: [{ ids: ['g01l08'], who: 'مؤمن' }], end: 'خلصت القصة: مؤمن رجع بالكيس معاه، والزيارة خلصت قبل ما تبدأ.' },
            b5: { say: [{ ids: ['g01l08'], who: 'مؤمن' }], end: 'خلصت القصة: مؤمن سابلك الهدية ومشي، وقال إنه هييجي تاني.' },
        },
    },
    hanafi2: {
        id: 'hanafi2', title: 'أم حنفي والكنس', place: 'street', who: 'أم حنفي',
        setup: 'أم حنفي بتكنس قدام بيتها، والتراب رجع تاني، وهي بتشتكي لك.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c02l01'], who: 'أم حنفي' }], choices: [
                { ids: ['wm04'], next: 'b2a' }, { ids: ['k07'], next: 'b2a' }, { ids: ['v57'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c02l03'], who: 'أم حنفي' }], choices: [{ ids: ['pl09'], next: 'b3' }, { ids: ['wm13'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c02l07'], who: 'أم حنفي' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['an15'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c02l06'], who: 'أم حنفي' }], choices: [{ ids: ['w09'], next: 'b5' }, { ids: ['wm08'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c02l08'], who: 'أم حنفي' }], end: 'خلصت القصة: أم حنفي كملت كنس لوحدها، والكلام وقف عند كده.' },
            b5: { say: [{ ids: ['c02l08'], who: 'أم حنفي' }], end: 'خلصت القصة: أم حنفي خلصت كنسها وهي مبسوطة، وقالت هتعدي عليكي تاني.' },
        },
    },
    lotfy2: {
        id: 'lotfy2', title: 'عم لطفي والقعدة', place: 'street', who: 'عم لطفي',
        setup: 'عم لطفي فاتح دكانه من الفجر، وبيقولك إن الشارع ما بينام إلا لما يقفل هو.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c15l01'], who: 'عم لطفي' }], choices: [
                { ids: ['k04'], next: 'b2a' }, { ids: ['wm03'], next: 'b2a' }, { ids: ['an14'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c15l03'], who: 'عم لطفي' }], choices: [{ ids: ['t16'], next: 'b3' }, { ids: ['pl10'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c15l07'], who: 'عم لطفي' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v92'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c15l06'], who: 'عم لطفي' }], choices: [{ ids: ['wm07'], next: 'b5' }, { ids: ['h02'], next: 'b5' }] },
            b4c: { say: [{ ids: ['c15l08'], who: 'عم لطفي' }], end: 'خلصت القصة: عم لطفي شال الكوباية وسكت، والقعدة خلصت.' },
            b5: { say: [{ ids: ['c15l08'], who: 'عم لطفي' }], end: 'خلصت القصة: قعدتوا تحكوا لحد ما الشارع سكت، وعم لطفي قال تصبحي على خير.' },
        },
    },
    samir2: {
        id: 'samir2', title: 'عم سمير والقفة', place: 'street', who: 'عم سمير',
        setup: 'عم سمير لافف لك قفة فيها خضار وقال إنها هدية، مش للبيع.',
        start: 'b1',
        beats: {
            b1: { say: [{ ids: ['c07l05'], who: 'عم سمير' }], choices: [
                { ids: ['wm02'], next: 'b2a' }, { ids: ['wm09'], next: 'b2a' }, { ids: ['an14'], next: 'b2b' }] },
            b2a: { say: [{ ids: ['c07l06'], who: 'عم سمير' }], choices: [{ ids: ['wm12'], next: 'b3' }, { ids: ['pl08'], next: 'b3' }] },
            b2b: { say: [{ ids: ['c07l07'], who: 'عم سمير' }], choices: [{ ids: ['pl06'], next: 'b3' }, { ids: ['v93'], next: 'b4c' }] },
            b3: { say: [{ ids: ['c07l08'], who: 'عم سمير' }], end: 'خلصت القصة: خدتي القفة وشكرتيه، ورجع لعربيته ينده من تاني.' },
            b4c: { say: [{ ids: ['c07l08'], who: 'عم سمير' }], end: 'خلصت القصة: عم سمير شال القفة ورجعها للعربية، ومشي من غير كلام.' },
        },
    },
};

export const STORY_ORDER = ['nadia', 'momen', 'hanafi', 'lotfy', 'samir', 'nadia2', 'momen2', 'hanafi2', 'lotfy2', 'samir2'];
