// All the words live in world-data.json, not in this bundle: the stories and their
// beats, the things you can tap in each room, the people standing in the world, and
// the shop prices. The page reads that file when it opens, so the content can be
// edited without touching any code.
import type { SceneName } from './scenes';
import type { Spot, Person } from './spots';
import type { Story } from './stories';

export type ShopItem = { id: string; name: string; price: number };
export type ShopDef = { kind: string; name: string; keeper: string; greet: string };
export type NewsItem = { id: string; who: string; path: string; text: string };
export type CreatorLine = { text: string; src: string };
// reader: what the on-screen tag says about the voice reading this person's words.
// Defaults to her own voice; a person whose lines are read in another voice says so.
export type Creator = { id: string; name: string; note?: string; reader?: string; lines: CreatorLine[] };
// one line in her memory book, with where it came from
export type NoteLine = { text: string; src: string };
// a thing a neighbour brought her, and where she put it
export type DecorItem = { id: string; name: string; draw: string; clip?: string; text?: string };
export type Alley = { id: string; name: string; tint: string; people: Person[] };
export type WorldData = {
    build: string;
    stories: Record<string, Story>;
    storyOrder: string[];
    spots: Record<SceneName, Spot[]>;
    people: Record<SceneName, Person[]>;
    shop: Record<string, ShopItem[]>;
    shops: ShopDef[];
    news: NewsItem[];
    creators: Creator[];
    notebook: NoteLine[];
    decor: DecorItem[];
    alleys: Alley[];
    storyPool: string[];
};

// Bumped on every push, and shown in the corner, so a cached copy cannot pass for
// the current one. Open the page with ?v=BUILD to be sure.
export const BUILD = '69';

let DATA: WorldData | null = null;

export async function loadWorldData(): Promise<WorldData> {
    const r = await fetch('world-data.json?v=' + BUILD, { cache: 'no-store' });
    if (!r.ok) throw new Error('world-data.json ' + r.status);
    DATA = (await r.json()) as WorldData;
    return DATA;
}

export function data(): WorldData {
    if (!DATA) throw new Error('world-data.json is not loaded yet');
    return DATA;
}

export const spotsOf = (s: SceneName): Spot[] => data().spots[s] ?? [];
export const peopleOf = (s: SceneName): Person[] => data().people[s] ?? [];
export const storiesOf = (): Record<string, Story> => data().stories;
export const storyOrder = (): string[] => data().storyOrder;
export const shopItems = (kind: string): ShopItem[] => data().shop[kind] ?? [];
export const shops = (): ShopDef[] => data().shops ?? [];
// the radio: every item is a recorded clip in an old man's voice, never written here
export const news = (): NewsItem[] => data().news ?? [];
// the stories she tells by herself, all her own recordings
export const storyPool = (): string[] => data().storyPool ?? [];
// real people from the Egyptian street, with their own written words and a source
// tag for each. They are quotes, not recordings, so they are never voiced.
export const creators = (): Creator[] => data().creators ?? [];
// her memory book: real things about him, each one carrying where it came from
export const notebook = (): NoteLine[] => data().notebook ?? [];
// the old house's decor, exactly the eight things the old build had
export const decor = (): DecorItem[] => data().decor ?? [];
// the neighbourhoods he can move between, each with its own people and its own light
export const alleys = (): Alley[] => data().alleys ?? [];
