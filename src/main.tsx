import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import { ROOM, HER, RADIO, LAMP, BOOK } from './room';
import BEDROOM from './bedroom';
import STREET from './street';
import KITCHEN from './kitchen';
import STUDY from './study';
import { MOOD_FOR, type Mood } from './tones';
import { SITUATIONS, nextSituation, situationIn, type Effect, type Option, type Place, type Situation } from './situations';
import { voiceFor, tapVoice, clipFrom, type Clip } from './library';
import type { Spot, Person } from './spots';
import type { Say } from './stories';
import { BUILD, loadWorldData, spotsOf, peopleOf, storiesOf, storyOrder, shopItems, shops, news, storyPool, creators, alleys, notebook, decor } from './data';
import { TEXT } from './voicemap';
import type { SceneName } from './scenes';
import { loadMem, noteVisit, note as noteMem, callbackLine, type Mem } from './memory';

type Scene = { door: 'shut' | 'open'; gift: boolean; cat: 'here' | 'gone' };
const START: Scene = { door: 'shut', gift: false, cat: 'gone' };

function apply(sc: Scene, e: Effect): Scene {
    switch (e) {
        case 'door-open': return { ...sc, door: 'open' };
        case 'door-shut': return { ...sc, door: 'shut' };
        case 'gift-on': return { ...sc, gift: true };
        case 'gift-off': return { ...sc, gift: false };
        case 'cat-here': return { ...sc, cat: 'here' };
        case 'cat-gone': return { ...sc, cat: 'gone' };
        default: return sc;
    }
}

const BASE = { room: ROOM, bedroom: BEDROOM, street: STREET, kitchen: KITCHEN, study: STUDY };


// The small window from the old build: it shows the Cairo sky for the hour it is
// there, not a fixed picture, so the room and the street agree with the clock.
type Phase = { sky: string; disc: [number, number, number, string] | null; stars: boolean };

function cairoHour(): number {
    const h = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Africa/Cairo' }).format(new Date());
    return parseInt(h, 10);
}

function phaseOf(h: number): Phase {
    if (h >= 4 && h < 6) return { sky: '#f0b7a0', disc: [18, 22, 5, '#f7d9a0'], stars: false };
    if (h >= 6 && h < 12) return { sky: '#cfe4ea', disc: [40, 12, 6, '#fbeab4'], stars: false };
    if (h >= 12 && h < 17) return { sky: '#e8dfc0', disc: [18, 12, 6, '#fbeab4'], stars: false };
    if (h >= 17 && h < 20) return { sky: '#e8a978', disc: [40, 22, 6, '#f7d9a0'], stars: false };
    return { sky: '#2b3a55', disc: [22, 14, 5, '#f0e6c0'], stars: true };
}

function WindowSky({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
    const ph = phaseOf(cairoHour());
    const mx = x + Math.floor(w / 2) - 1;
    const my = y + Math.floor(h / 2) - 1;
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} fill={ph.sky} />
            {ph.disc && <rect x={ph.disc[0]} y={ph.disc[1]} width={ph.disc[2]} height={ph.disc[2]} fill={ph.disc[3]} />}
            {ph.stars && <g>
                <rect x={x + 5} y={y + 4} width={1} height={1} fill="#f0e6c0" />
                <rect x={x + 12} y={y + 13} width={1} height={1} fill="#f0e6c0" />
                <rect x={x + 23} y={y + 6} width={1} height={1} fill="#f0e6c0" />
                <rect x={x + 28} y={y + 15} width={1} height={1} fill="#f0e6c0" />
            </g>}
            <rect x={mx} y={y} width={2} height={h} fill="#8a6a4a" />
            <rect x={x} y={my} width={w} height={2} fill="#8a6a4a" />
        </g>
    );
}

// What a screen reader says for the scene. Every room used to be announced as
// الصالة, so the kitchen and the street both read out as the living room.
const SCENE_LABEL: Record<SceneName, string> = {
    room: 'الصالة',
    bedroom: 'أوضة سيلينا',
    kitchen: 'مطبخ سيلينا',
    study: 'ركن مذاكرة سيلينا',
    street: 'الشارع قدام البيت',
};

type RoomProps = {
    sc: Scene; scene: SceneName; mood: Mood;
    spots: Spot[];
    people: Person[];
    pets: { catX: number; dogX: number; bob: number } | null;
    inert: boolean;
    held: boolean;
    drop: Drop | null;
    carryKind: CarryKind;
    onDrop: () => void;
    giftsHere: { g: Gift; i: number }[];
    onGift: (i: number, x: number, y: number) => void;
    onPet: (who: 'cat' | 'dog') => void;
    onStone: () => void;
    showSpots: boolean;
    onSpot: (ids: string[], who?: string, act?: 'book' | 'lamp' | 'radio', name?: string) => void;
    lampOn: boolean;
    tint?: string;
    clock: string | null;
    pos: { x: number; y: number };
    dragging: boolean;
    svgRef: React.RefObject<SVGSVGElement>;
    onHerDown: (e: React.PointerEvent) => void;
    onPointerMove: (e: React.PointerEvent) => void;
    onPointerUp: (e: React.PointerEvent) => void;
};


// the sixth person of ناس الحارة, drawn at the same pixel size as the residents:
// grey short hair, grey stubble, dark suit over a dark shirt, hands clasped
function DiaaPortrait() {
    const skin = '#c99a6a', hair = '#8f8f8f', stubble = '#b0aaa2', suit = '#2b2b30', shirt = '#1b1b20';
    return (
        <svg className="portrait" viewBox="0 0 20 63" width={34} height={107} role="img" aria-label="دكتور ضياء العوضي">
            <rect x={5} y={47} width={5} height={14} fill={suit} />
            <rect x={11} y={47} width={5} height={14} fill={suit} />
            <rect x={4} y={58} width={7} height={3} fill="#241a16" />
            <rect x={10} y={58} width={7} height={3} fill="#241a16" />
            <rect x={2} y={21} width={16} height={27} fill={suit} />
            <rect x={0} y={23} width={3} height={18} fill={suit} />
            <rect x={17} y={23} width={3} height={18} fill={suit} />
            <rect x={8} y={21} width={4} height={7} fill={shirt} />
            <rect x={8} y={21} width={2} height={2} fill="#d8d3c8" />
            <rect x={12} y={21} width={2} height={2} fill="#d8d3c8" />
            <rect x={7} y={36} width={6} height={3} fill={skin} />
            <rect x={8} y={17} width={4} height={4} fill={skin} />
            <rect x={4} y={3} width={12} height={14} fill={skin} />
            <rect x={3} y={1} width={14} height={5} fill={hair} />
            <rect x={3} y={5} width={2} height={7} fill={hair} />
            <rect x={15} y={5} width={2} height={7} fill={hair} />
            <rect x={5} y={13} width={10} height={3} fill={stubble} />
            <rect x={7} y={7} width={2} height={1} fill="#6f6a64" />
            <rect x={11} y={7} width={2} height={1} fill="#6f6a64" />
            <rect x={7} y={8} width={2} height={2} fill="#2a1d18" />
            <rect x={11} y={8} width={2} height={2} fill="#2a1d18" />
            <rect x={8} y={12} width={4} height={1} fill="#7a5a4a" />
        </svg>
    );
}

// one drawing per thing the old house had, small enough to sit in a room
function DecorArt({ draw }: { draw: string }) {
    switch (draw) {
        case 'plant': return <g><rect x={-5} y={-4} width={10} height={7} rx={1} fill="#a9613a" /><rect x={-2} y={-10} width={4} height={6} fill="#3f8a52" /><rect x={1} y={-13} width={3} height={5} fill="#4fa063" /></g>;
        case 'frame': return <g><rect x={-8} y={-9} width={16} height={12} rx={1} fill="#c9a050" /><rect x={-6} y={-7} width={12} height={8} fill="#8fb8d8" /><rect x={-2} y={-4} width={2} height={2} fill="#f6efc8" /></g>;
        case 'kilim': return <g><rect x={-11} y={-2} width={22} height={4} rx={1} fill="#a24a3a" /><rect x={-7} y={-1} width={4} height={2} fill="#e0c080" /><rect x={1} y={-1} width={4} height={2} fill="#e0c080" /></g>;
        case 'lantern': return <g><rect x={-4} y={-12} width={8} height={10} rx={2} fill="#d9a441" /><rect x={-2} y={-9} width={4} height={4} fill="#fff3c4" /></g>;
        case 'drawing': return <g><rect x={-7} y={-8} width={14} height={10} fill="#fff" stroke="#c9a050" strokeWidth={1} /><rect x={-4} y={-4} width={3} height={3} fill="#3f8a52" /><rect x={1} y={-6} width={2} height={2} fill="#e0a43a" /></g>;
        case 'tea-set': return <g><rect x={-8} y={-2} width={16} height={3} rx={1} fill="#e0e0e0" /><rect x={-3} y={-6} width={5} height={4} rx={1} fill="#d9a441" /><rect x={4} y={-4} width={3} height={2} fill="#e0e0e0" /></g>;
        case 'flowers': return <g><rect x={-4} y={-2} width={8} height={5} rx={1} fill="#e8e8e8" /><rect x={-4} y={-7} width={3} height={3} fill="#d9503a" /><rect x={0} y={-9} width={3} height={3} fill="#e86a9a" /><rect x={3} y={-5} width={3} height={3} fill="#f0c040" /></g>;
        case 'rug': return <g><rect x={-12} y={-3} width={24} height={5} rx={2} fill="#c9a050" /><rect x={-7} y={-2} width={14} height={3} rx={1} fill="#a24a3a" /></g>;
        default: return <g><rect x={-3} y={-3} width={6} height={6} fill="#c9a050" /></g>;
    }
}

function Room({ sc, scene, mood, spots, people, pets, held, drop, carryKind, onDrop, giftsHere, onGift, inert, lampOn, tint, clock, onPet, onStone, showSpots, onSpot, pos, dragging, svgRef, onHerDown, onPointerMove, onPointerUp }: RoomProps) {
    const base = BASE[scene];
    return (
        <svg ref={svgRef} className={'px-scene' + (dragging ? ' dragging' : '')} data-mood={mood} viewBox="0 0 160 100" shapeRendering="crispEdges" role="img" aria-label={SCENE_LABEL[scene]}
            onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
            {base.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />)}
            {/* each neighbourhood has its own light on the same street */}
            {tint && <rect x={0} y={0} width={160} height={100} fill={tint} opacity={0.35} pointerEvents="none" />}
            {/* the things in the room: tap one and she answers in her own voice */}
            {spots.map((sp, i) => (
                <rect key={'sp' + i} className="spot" x={sp.x} y={sp.y} width={sp.w} height={sp.h}
                    fill={showSpots ? 'rgba(200,40,40,0.30)' : 'transparent'}
                    pointerEvents={inert ? 'none' : 'auto'}
                    aria-label={sp.n} role="button" tabIndex={-1}
                    onClick={() => onSpot(sp.ids, undefined, sp.act, sp.n)} />
            ))}
            {scene === 'room' && (
                <g>
                    {RADIO.map((r, i) => <rect key={'rd' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />)}
                    {LAMP.map((r, i) => <rect key={'lp' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={lampOn && i < 2 ? '#fff0b0' : r.c} />)}
                    {BOOK.map((r, i) => <rect key={'bk' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />)}
                    {lampOn && <rect x={0} y={0} width={160} height={100} fill="#ffe9a8" opacity={0.14} pointerEvents="none" />}
                </g>
            )}
            {(scene === 'room' || scene === 'bedroom') && <WindowSky x={15} y={9} w={34} h={20} />}
            {scene === 'kitchen' && <WindowSky x={15} y={9} w={28} h={18} />}
            {/* the other people in the world: tap one and they speak in their own voice */}
            {people.map((p, i) => (
                <g key={'pp' + i}>
                    <rect x={p.x + 5} y={p.feet - 16} width={5} height={14} fill="#3a2a22" />
                    <rect x={p.x + 11} y={p.feet - 16} width={5} height={14} fill="#3a2a22" />
                    <rect x={p.x + 4} y={p.feet - 3} width={7} height={3} fill="#241a16" />
                    <rect x={p.x + 10} y={p.feet - 3} width={7} height={3} fill="#241a16" />
                    <rect x={p.x + 2} y={p.feet - 42} width={16} height={27} fill={p.cloth} />
                    <rect x={p.x} y={p.feet - 40} width={3} height={18} fill={p.cloth} />
                    <rect x={p.x + 17} y={p.feet - 40} width={3} height={18} fill={p.cloth} />
                    <rect x={p.x + 8} y={p.feet - 46} width={4} height={4} fill={p.skin} />
                    <rect x={p.x + 4} y={p.feet - 58} width={12} height={14} fill={p.skin} />
                    <rect x={p.x + 3} y={p.feet - 60} width={14} height={6} fill={p.scarf} />
                    <rect x={p.x + 3} y={p.feet - 54} width={2} height={9} fill={p.scarf} />
                    <rect x={p.x + 15} y={p.feet - 54} width={2} height={9} fill={p.scarf} />
                    <rect x={p.x + 7} y={p.feet - 51} width={2} height={2} fill="#2a1d18" />
                    <rect x={p.x + 11} y={p.feet - 51} width={2} height={2} fill="#2a1d18" />
                    <rect className="spot" x={p.x} y={p.feet - 61} width={20} height={63}
                        fill={showSpots ? 'rgba(40,90,200,0.30)' : 'transparent'}
                        pointerEvents={inert ? 'none' : 'auto'}
                        aria-label={p.name} role="button" tabIndex={-1}
                        onClick={() => onSpot(p.ids, p.name)} />
                </g>
            ))}
            {/* the cat and the dog: they chase each other up and down the street */}
            {pets && (
                <g>
                    <g transform={'translate(' + pets.catX + ',' + (90 - pets.bob) + ') scale(1.5)'}>
                        <rect x={0} y={-6} width={1} height={4} fill="#8a7a6a" />
                        <rect x={1} y={-5} width={7} height={4} fill="#8a7a6a" />
                        <rect x={2} y={-1} width={1} height={1} fill="#6f6258" />
                        <rect x={6} y={-1} width={1} height={1} fill="#6f6258" />
                        <rect x={7} y={-7} width={4} height={4} fill="#8a7a6a" />
                        <rect x={7} y={-8} width={1} height={1} fill="#8a7a6a" />
                        <rect x={10} y={-8} width={1} height={1} fill="#8a7a6a" />
                        <rect x={8} y={-6} width={1} height={1} fill="#2a1d18" />
                        <rect x={10} y={-6} width={1} height={1} fill="#2a1d18" />
                        <rect className="spot" x={-1} y={-9} width={13} height={10} fill="transparent" aria-label="القطة" role="button" tabIndex={-1} pointerEvents={inert ? 'none' : 'auto'} onClick={() => onPet('cat')} />
                    </g>
                    <g transform={'translate(' + pets.dogX + ',' + (90 - pets.bob) + ') scale(1.5)'}>
                        <rect x={0} y={-9} width={1} height={3} fill="#8a5a3a" />
                        <rect x={1} y={-7} width={9} height={5} fill="#b8895a" />
                        <rect x={2} y={-2} width={2} height={2} fill="#8a5a3a" />
                        <rect x={7} y={-2} width={2} height={2} fill="#8a5a3a" />
                        <rect x={9} y={-9} width={5} height={5} fill="#b8895a" />
                        <rect x={9} y={-10} width={2} height={2} fill="#8a5a3a" />
                        <rect x={12} y={-8} width={1} height={1} fill="#2a1d18" />
                        <rect x={11} y={-6} width={3} height={1} fill="#6b4a34" />
                        <rect className="spot" x={-1} y={-11} width={16} height={12} fill="transparent" aria-label="الكلب" role="button" tabIndex={-1} pointerEvents={inert ? 'none' : 'auto'} onClick={() => onPet('dog')} />
                    </g>
                </g>
            )}
            {scene === 'street' && !held && !drop && (
                <rect className="spot" x={46} y={84} width={6} height={5} fill={showSpots ? 'rgba(40,90,200,0.30)' : 'transparent'}
                    aria-label="الحجر" role="button" tabIndex={-1} pointerEvents={inert ? 'none' : 'auto'} onClick={onDrop} />
            )}
            {scene === 'street' && !held && !drop && (
                <g><rect x={46} y={84} width={6} height={5} fill="#a09a90" /><rect x={47} y={85} width={2} height={1} fill="#c8c2b8" /></g>
            )}
            {/* the thing she put down, exactly where she left it */}
            {drop && drop.scene === scene && !held && (
                <g>
                    <rect className="spot" x={drop.x} y={drop.y} width={9} height={7} fill={showSpots ? 'rgba(40,90,200,0.30)' : 'transparent'}
                        aria-label="الحجر" role="button" tabIndex={-1} pointerEvents={inert ? 'none' : 'auto'} onClick={onDrop} />
                    {drop.kind === 'stone' ? (
                        <>
                            <rect x={drop.x + 1} y={drop.y + 1} width={6} height={5} fill="#a09a90" />
                            <rect x={drop.x + 2} y={drop.y + 2} width={2} height={1} fill="#c8c2b8" />
                        </>
                    ) : (
                        <>
                            <rect x={drop.x + 1} y={drop.y} width={7} height={7} fill="#b98a55" />
                            <rect x={drop.x + 2} y={drop.y + 1} width={5} height={2} fill="#e0c39a" />
                        </>
                    )}
                </g>
            )}
            {/* the study timer: a wall clock on the empty wall beside the desk */}
            {clock && (
                <g className="study-clock">
                    <rect x={28} y={5} width={48} height={19} rx={2} fill="#3a2a22" />
                    <rect x={30} y={7} width={44} height={15} rx={2} fill="#0d1a20" />
                    <text x={52} y={19} textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#8ff0c0">{clock}</text>
                </g>
            )}
            <g className="her-body" transform={'translate(' + pos.x + ',' + pos.y + ')'}>
            {held && (carryKind === 'stone' ? (
                <g>
                    {/* the thing she picked up, held at her side where it can be seen */}
                    <rect x={63} y={54} width={8} height={7} fill="#a09a90" />
                    <rect x={64} y={55} width={3} height={2} fill="#c8c2b8" />
                    <rect x={63} y={60} width={8} height={1} fill="#7d7870" />
                </g>
            ) : (
                <g>
                    {/* a paper bag from a shop: the same hands, a different thing */}
                    <rect x={63} y={53} width={9} height={9} fill="#b98a55" />
                    <rect x={64} y={54} width={7} height={2} fill="#e0c39a" />
                    <rect x={63} y={61} width={9} height={1} fill="#8a5f33" />
                </g>
            ))}
            {HER.filter((r) => r.y >= 52).map((r, i) => <rect key={'hb' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />)}
            <g className="her-head">
                {HER.filter((r) => r.y < 52).map((r, i) => <rect key={'hh' + i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />)}
                <g className="her-blink">
                    <rect x={46} y={42} width={3} height={3} fill="#d9a06b" />
                    <rect x={53} y={42} width={3} height={3} fill="#d9a06b" />
                    <rect x={46} y={43} width={3} height={1} fill="#2a1d18" />
                    <rect x={53} y={43} width={3} height={1} fill="#2a1d18" />
                </g>
                <g className="her-face">
                    <rect x={46} y={46} width={10} height={6} fill="#d9a06b" />
                    <g className="mood mood-neutral"><rect x={49} y={48} width={4} height={1} fill="#a96860" /></g>
                    <g className="mood mood-happy">
                        <rect x={49} y={48} width={4} height={1} fill="#a96860" />
                        <rect x={48} y={47} width={1} height={1} fill="#a96860" />
                        <rect x={53} y={47} width={1} height={1} fill="#a96860" />
                    </g>
                    <g className="mood mood-annoyed">
                        <rect x={49} y={49} width={4} height={1} fill="#a96860" />
                        <rect x={46} y={42} width={3} height={1} fill="#d9a06b" />
                        <rect x={53} y={42} width={3} height={1} fill="#d9a06b" />
                    </g>
                    <g className="mood mood-sad">
                        <rect x={49} y={50} width={1} height={1} fill="#a96860" />
                        <rect x={50} y={49} width={2} height={1} fill="#a96860" />
                        <rect x={52} y={50} width={1} height={1} fill="#a96860" />
                        <rect x={46} y={42} width={3} height={1} fill="#d9a06b" />
                        <rect x={53} y={42} width={3} height={1} fill="#d9a06b" />
                    </g>
                </g>
            </g>
            {/* her own handle: drag her anywhere, or tap her to hear a line */}
            <rect className="her-grip" x={30} y={18} width={42} height={74} fill="transparent"
                aria-label="سيلينا" role="button" tabIndex={-1} onPointerDown={onHerDown} />
            </g>
            {/* the things the neighbours brought her, exactly where she put them */}
            {giftsHere.map(({ g, i }) => (
                <g key={'gift' + i} transform={'translate(' + SLOTS[g.slot % 4].x + ',' + SLOTS[g.slot % 4].y + ')'}>
                    <rect className="spot" x={-13} y={-14} width={26} height={20} fill={showSpots ? 'rgba(40,90,200,0.25)' : 'transparent'}
                        aria-label={decorName(g.item)} role="button" tabIndex={-1} pointerEvents={inert ? 'none' : 'auto'} onClick={(e) => onGift(i, e.clientX, e.clientY)} />
                    {/* the drawing must not swallow the tap: the target stays the whole thing */}
                    <g pointerEvents="none"><DecorArt draw={decor().find((d) => d.id === g.item)?.draw ?? 'plant'} /></g>
                </g>
            ))}
            {sc.door === 'open' && scene === 'room' && (
                <g>
                    <rect x={144} y={19} width={14} height={45} fill="#2b211c" />
                    <rect x={136} y={19} width={8} height={45} fill="#c9a877" />
                    <rect x={136} y={19} width={8} height={2} fill="#8a6a4a" />
                    <rect x={136} y={62} width={8} height={2} fill="#8a6a4a" />
                    <rect x={146} y={62} width={12} height={3} fill="#f2d98a" />
                </g>
            )}
            {sc.gift && (
                <g>
                    <rect x={38} y={58} width={13} height={9} fill="#d94f3d" />
                    <rect x={38} y={58} width={13} height={2} fill="#e8674f" />
                    <rect x={43} y={58} width={2} height={9} fill="#f0b429" />
                    <rect x={38} y={62} width={13} height={2} fill="#f0b429" />
                </g>
            )}
            {sc.cat === 'here' && (
                <g>
                    <rect x={5} y={80} width={11} height={6} fill="#4a3a34" />
                    <rect x={13} y={75} width={6} height={6} fill="#4a3a34" />
                    <rect x={14} y={76} width={2} height={2} fill="#e8d08a" />
                    <rect x={4} y={77} width={2} height={4} fill="#4a3a34" />
                    <rect x={7} y={86} width={2} height={2} fill="#4a3a34" />
                    <rect x={12} y={86} width={2} height={2} fill="#4a3a34" />
                </g>
            )}
        </svg>
    );
}

// Each room speaks for itself: the caption under the scene names the place she is
// standing in, so a bedroom scene never says الصالة.
const CAPTION: Record<SceneName, string> = {
    room: 'سيلينا: أنا واقفة هنا في الصالة، مستنياك.',
    bedroom: 'سيلينا: ده أوضتي، أنا هنا لو محتاجني.',
    kitchen: 'سيلينا: أنا في المطبخ، الشاي على النار.',
    study: 'سيلينا: ده ركن مذاكرتي، والامتحان قرّب.',
    street: 'سيلينا: أنا واقفة في الشارع قدام البيت.',
};

// The countdown is computed, never typed, so it cannot go stale.
function daysToExam(): number {
    const now = new Date();
    const exam = new Date(now.getFullYear(), 11, 17);
    if (exam.getTime() < now.getTime()) return 0;
    return Math.ceil((exam.getTime() - now.getTime()) / 86400000);
}

// Egyptian Arabic counts the days properly: one day, two days, then the plural
// up to ten, then back to the singular. A fixed "يوم" reads wrong on most days.
function examLine(days: number): string {
    if (days <= 0) return 'الامتحان النهاردة، ربنا معاك';
    if (days === 1) return 'فاضل يوم واحد على الامتحان';
    if (days === 2) return 'فاضل يومين على الامتحان';
    if (days <= 10) return 'فاضل ' + days + ' أيام على الامتحان';
    return 'فاضل ' + days + ' يوم على الامتحان';
}

// The study timer: twenty-five minutes of work, counted from a real start time so
// it keeps running while the app is on another room.
const FOCUS_MIN = 25;

function mmss(total: number): string {
    const m = Math.floor(Math.max(0, total) / 60);
    const sec = Math.max(0, total) % 60;
    return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

// Where she stands in each room survives a reload, so she stays where he put her.
const POSES_KEY = 'bn-poses-v1';
// where she left the thing she was carrying, so the next visit finds it there
const DROP_KEY = 'bn-drop-v1';
// what she is holding right now, so it is still in her hand on the next visit
const CARRY_KEY = 'bn-carry-v1';
// the things the neighbours brought her, and where she put each one
const GIFTS_KEY = 'bn-gifts-v1';
// the things he broke: they never come back, and no neighbour brings them again
const BROKEN_KEY = 'bn-broken-v1';
function loadBroken(): string[] {
    try {
        const raw = localStorage.getItem(BROKEN_KEY);
        const v = raw ? JSON.parse(raw) : [];
        return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
    } catch { return []; }
}
type Gift = { item: string; from: string; placed: SceneName | null; slot: number };
// four places in a room: floor left, wall left, wall right, floor right
const SLOTS = [{ x: 26, y: 74 }, { x: 44, y: 30 }, { x: 104, y: 30 }, { x: 128, y: 74 }];
const PLACE_AR: Record<string, string> = { room: 'صالة', bedroom: 'أوضة', kitchen: 'مطبخ', study: 'مذاكرة' };
const decorName = (id: string) => decor().find((d) => d.id === id)?.name ?? id;
type CarryKind = 'stone' | 'parcel';
type Drop = { scene: SceneName; x: number; y: number; kind: CarryKind };


function App() {
    const [sc, setSc] = useState<Scene>(START);
    const [focusStart, setFocusStart] = useState<number | null>(null);
    const [nowTick, setNowTick] = useState<number>(() => Date.now());
    const [book, setBook] = useState(false);
    // the book opens from any room, so bring it into view when it opens
    const bookRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (book && bookRef.current) bookRef.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, [book]);
    const [poses, setPoses] = useState<Record<SceneName, { x: number; y: number }>>(() => {
        const empty: Record<SceneName, { x: number; y: number }> = {
            room: { x: 0, y: 0 }, bedroom: { x: 0, y: 0 }, kitchen: { x: 0, y: 0 }, study: { x: 0, y: 0 }, street: { x: 0, y: 0 },
        };
        try {
            const raw = localStorage.getItem(POSES_KEY);
            if (!raw) return empty;
            return { ...empty, ...(JSON.parse(raw) as Partial<Record<SceneName, { x: number; y: number }>>) };
        } catch { return empty; }
    });
    // the words come from world-data.json, so the page waits for it once
    const [ready, setReady] = useState(false);
    const [loadErr, setLoadErr] = useState('');
    // read what happened last time, then count this visit
    React.useEffect(() => {
        const m = loadMem();
        setCallback(callbackLine(m));
        setRecent(m.recent);
        mem.current = noteVisit(m);
        setRecent(mem.current.recent);
    }, []);

    function remember(k: string) {
        if (!mem.current) return;
        mem.current = noteMem(mem.current, k);
        setRecent(mem.current.recent);
    }

    React.useEffect(() => {
        let alive = true;
        loadWorldData().then(() => { if (alive) setReady(true); })
            .catch((e: unknown) => { if (alive) setLoadErr(String((e as Error)?.message ?? e)); });
        return () => { alive = false; };
    }, []);
    const [dragging, setDragging] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);
    const dragRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number; moved: boolean } | null>(null);

    React.useEffect(() => {
        if (focusStart === null) return;
        const id = window.setInterval(() => setNowTick(Date.now()), 500);
        return () => window.clearInterval(id);
    }, [focusStart]);

    const focusLeft = focusStart === null ? FOCUS_MIN * 60 : FOCUS_MIN * 60 - Math.floor((nowTick - focusStart) / 1000);
    // A scene that continues: the beat he is on, and the ending it reaches.
    const [story, setStory] = useState<{ id: string; beat: string; done: boolean } | null>(null);
    const pendingHer = useRef<string[] | null>(null);
    // the shop: nothing real is ever paid, the basket is just a count of what she took
    const [shop, setShop] = useState<{ kind: string; basket: { id: string; name: string; price: number }[] } | null>(null);
    // every line the scene speaks, in order, with whose mouth it came out of
    const [log, setLog] = useState<{ who: string; text: string }[]>([]);
    const [speaking, setSpeaking] = useState(false);
    const busy = useRef(false);
    // the cat and the dog, and the stone she can carry
    const [petT, setPetT] = useState(0);
    const [held, setHeld] = useState(false);
    // the thing she put down stays in that room, even after a reload
    const [drop, setDrop] = useState<Drop | null>(null);
    // what is in her hands: the stone, or a paper bag from a shop
    const [carryKind, setCarryKind] = useState<CarryKind>('stone');
    // the neighbours' gifts and where each one is
    const [gifts, setGifts] = useState<Gift[]>([]);
    const [decorPanel, setDecorPanel] = useState(false);
    const [giftNotice, setGiftNotice] = useState<string | null>(null);
    // the choice that opens on a thing he tapped: move it, break it, or leave it
    const [giftMenu, setGiftMenu] = useState<{ i: number; x: number; y: number } | null>(null);
    const [broken, setBroken] = useState<string[]>(loadBroken);
    useEffect(() => {
        if (!giftMenu) return;
        const onDoc = (e: MouseEvent) => {
            const el = e.target as Element | null;
            if (el && el.closest && el.closest('.gift-menu')) return;
            setGiftMenu(null);
        };
        // the tap that opened the menu must not be the tap that closes it again
        const t = window.setTimeout(() => document.addEventListener('click', onDoc), 0);
        return () => { window.clearTimeout(t); document.removeEventListener('click', onDoc); };
    }, [giftMenu]);
    const [carryName, setCarryName] = useState('الحجر');
    useEffect(() => {
        try {
            const rawGifts = localStorage.getItem(GIFTS_KEY);
            if (rawGifts) {
                const gs = JSON.parse(rawGifts) as Gift[];
                const gone = loadBroken();
                if (Array.isArray(gs)) setGifts(gs.filter((g) => g && typeof g.item === 'string' && !gone.includes(g.item)));
            }
        } catch { /* private mode: the house starts empty */ }
    }, []);

    useEffect(() => {
        try {
            const carried = localStorage.getItem(CARRY_KEY);
            if (carried) {
                const c = carried === 'stone' ? { kind: 'stone' as CarryKind, name: 'الحجر' } : (JSON.parse(carried) as { kind: CarryKind; name: string });
                setHeld(true); setCarryKind(c.kind ?? 'stone'); setCarryName(c.name ?? 'الحجر');
                return;
            }
            const raw = localStorage.getItem(DROP_KEY);
            if (!raw) return;
            const d = JSON.parse(raw) as Drop;
            if (d && typeof d.x === 'number' && typeof d.y === 'number' && d.scene) setDrop(d);
        } catch { /* private mode: nothing is remembered, nothing breaks */ }
    }, []);
    const [lampOn, setLampOn] = useState(false);
    // the people of the alley: their own written words, quoted with a source tag
    const [alleyOpen, setAlleyOpen] = useState(false);
    // which neighbourhood of the street he is standing in
    const [alleyIdx, setAlleyIdx] = useState(0);
    const [quote, setQuote] = useState<{ name: string; text: string; src: string; note?: string; reader?: string; clip?: string } | null>(null);
    // what she remembers of him, on this device only
    const mem = useRef<Mem | null>(null);
    const [callback, setCallback] = useState<string | null>(null);
    const [recent, setRecent] = useState<{ k: string; at: string }[]>([]);
    const quoteTurn = useRef<Record<string, number>>({});
    const [sit, setSit] = useState<Situation>(() => nextSituation(null));
    const [bubble, setBubble] = useState<string>(CAPTION.room);
    const [mood, setMood] = useState<Mood>('neutral');
    const lastClip = useRef<string | null>(null);
    const audio = useRef<HTMLAudioElement | null>(null);

    // One audio element, reused for every clip. iOS keeps an element unlocked after
    // a tap; a brand new Audio object per clip is blocked and plays nothing.
    function audioEl(): HTMLAudioElement {
        if (!audio.current) {
            const a = new Audio();
            a.preload = 'auto';
            audio.current = a;
        }
        return audio.current;
    }

    function speak(clip: Clip | { id: string; text: string; data: string }, who = 'سيلينا') {
        lastClip.current = clip.id;
        const a = audioEl();
        a.pause();
        // The project's audio evidence hook. bnSpeech: the clip she was asked to speak.
        // bnPlaying: set only once the browser reports sound is really playing. Both
        // are cleared when the clip ends, fails or is blocked, so neither goes stale.
        const root = document.documentElement;
        const clear = () => { delete root.dataset.bnSpeech; delete root.dataset.bnPlaying; };
        root.dataset.bnSpeech = clip.id;
        delete root.dataset.bnPlaying;
        (window as unknown as { bnAudio?: HTMLAudioElement }).bnAudio = a;
        a.src = clip.data;
        a.onplaying = () => { root.dataset.bnPlaying = clip.id; };
        a.onended = clear;
        a.onerror = clear;
        void a.play().catch(clear); // a tap that the browser blocks stays silent
        // a neighbour's own recording has no transcript, so the bubble says who it is
        setBubble(who === 'سيلينا' ? 'سيلينا: ' + clip.text : (clip.text ? who + ': ' + clip.text : who));
        setLog((cur) => [...cur, { who, text: clip.text }]);
    }

    function choose(opt: Option) {
        setSc((cur) => apply(cur, opt.effect));
        setMood(MOOD_FOR[opt.tone] ?? 'neutral');
        const clip = voiceFor(opt.tone, lastClip.current);
        if (clip) speak(clip);
        else setBubble('سيلينا: ' + opt.reaction);
    }

    // A story plays its lines in order: her pick first, then whoever answers her,
    // and the scene moves on when the last one finishes. A clip that cannot load
    // never stalls the scene.
    function playSeq(items: Say[], onDone?: () => void) {
        let i = 0;
        let finished = false;
        busy.current = true;
        setSpeaking(true);
        // a clip that never fires ended or error must not lock the scene forever.
        // The timer restarts for every clip, so a long sequence is never cut short.
        let guard = 0;
        const arm = () => {
            window.clearTimeout(guard);
            guard = window.setTimeout(() => { if (!finished) { finished = true; busy.current = false; setSpeaking(false); } }, 20000);
        };
        const finish = () => {
            if (finished) return;
            finished = true;
            busy.current = false;
            window.clearTimeout(guard);
            setSpeaking(false);
            onDone?.();
        };
        const step = () => {
            if (i >= items.length) { finish(); return; }
            const it = items[i++];
            const c = it.data
                ? { id: it.ids[0], text: it.text ?? '', data: it.data }
                : clipFrom(it.ids, lastClip.current);
            if (!c) { step(); return; }
            lastClip.current = c.id;
            const a = audioEl();
            a.pause();
            a.src = c.data;
            (window as unknown as { bnAudio?: HTMLAudioElement }).bnAudio = a;
            const root = document.documentElement;
            root.dataset.bnSpeech = c.id;
            delete root.dataset.bnPlaying;
            arm();
            let moved = false;
            const go = () => { if (moved) return; moved = true; delete root.dataset.bnSpeech; delete root.dataset.bnPlaying; step(); };
            a.onplaying = () => { root.dataset.bnPlaying = c.id; };
            a.onended = go;
            a.onerror = go;
            const mine = !it.who || it.who === 'سيلينا';
            const who = mine ? 'سيلينا' : (it.who as string);
            setBubble(mine ? 'سيلينا: ' + c.text : (c.text ? who + ': ' + c.text : who));
            setLog((cur) => [...cur, { who, text: c.text }]);
            void a.play().catch(go);
        };
        step();
    }

    function openStory(id: string) {
        pendingHer.current = null;
        setLog([]);
        setStory({ id, beat: storiesOf()[id].start, done: false });
        setSc(START);
        setMood('neutral');
        setTimeout(() => setBubble(CAPTION.street), 0);
    }

    function nextStory() {
        const at = story ? storyOrder().indexOf(story.id) : -1;
        openStory(storyOrder()[(at + 1) % storyOrder().length]);
    }

    // the opening scene, so the page does not start on a dead end
    React.useEffect(() => {
        if (ready && !story) openStory(storyOrder()[Math.floor(Math.random() * storyOrder().length)]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ready]);

    React.useEffect(() => {
        if (!story) return;
        const b = storiesOf()[story.id]?.beats[story.beat];
        if (!b) return;
        const her = pendingHer.current;
        pendingHer.current = null;
        const items: Say[] = her ? [{ ids: her }, ...(b.say ?? [])] : [...(b.say ?? [])];
        if (!items.length) return;
        playSeq(items, () => {
            if (b.end) {
                setStory((cur) => (cur ? { ...cur, done: true } : cur));
                remember('سمعت حكاية ' + storiesOf()[story.id].title);
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [story?.id, story?.beat]);

    function pick(c: { ids: string[]; next: string }) {
        pendingHer.current = c.ids;
        setMood('neutral');
        setStory((cur) => (cur ? { ...cur, beat: c.next, done: false } : cur));
    }

    // the radio is one tap away from anywhere, not only the sitting room shelf
    function playRadio() {
        if (busy.current) return;
        const items = news();
        if (!items.length) { say(['v21', 'v22']); return; }
        const it = items[Math.floor(Math.random() * items.length)];
        playSeq([{ ids: [it.id], who: it.who, data: it.path, text: it.text }]);
    }

    function openShop() {
        setStory(null);
        setShop({ kind: '', basket: [] });
        setBubble('سيلينا: دكاكين الشارع.');
    }

    // every shop has its keeper, and he greets her in his own recording
    function enterShop(def: { kind: string; name: string; keeper: string; greet: string }) {
        setShop({ kind: def.kind, basket: [] });
        remember('دخلت ' + def.name);
        playSeq([{ ids: [def.greet], who: def.keeper }]);
    }

    function buy(it: { id: string; name: string; price: number }) {
        setShop((cur) => (cur ? { ...cur, basket: [...cur.basket, it] } : cur));
        // she takes it in her hand, not just off the shelf into a number
        setHeld(true);
        setCarryKind('parcel');
        setCarryName(it.name);
        setDrop(null);
        try { localStorage.removeItem(DROP_KEY); localStorage.setItem(CARRY_KEY, JSON.stringify({ kind: 'parcel', name: it.name })); } catch { /* private mode */ }
        // her own lines about wanting something and taking it, nothing new recorded
        say(['k03', 'k04', 'pl04', 'h02', 'wm13']);
    }

    function closeShop() {
        setShop(null);
        say(['pl10', 'pl08']);
    }

    // Screen pixels back to the 160x100 space the rooms are drawn in.
    function svgPoint(clientX: number, clientY: number) {
        const svg = svgRef.current;
        if (!svg) return { x: 0, y: 0 };
        const m = svg.getScreenCTM();
        if (!m) return { x: 0, y: 0 };
        const pt = svg.createSVGPoint();
        pt.x = clientX; pt.y = clientY;
        const p = pt.matrixTransform(m.inverse());
        return { x: p.x, y: p.y };
    }

    function say(ids: string[], who?: string, act?: 'book' | 'lamp' | 'radio', name?: string) {
        // a scene that is playing keeps the floor: poking the world must not cut it off
        if (busy.current) return;
        if (act === 'lamp') setLampOn((v) => !v);
        if (act === 'radio') { playRadio(); return; }
        if (act === 'book') { setBook(true); setStory(null); setShop(null); }
        if (name) remember('لمست ' + name);
        // only a person brings a gift, never a shop awning or a lamp post
        if (who && scene === 'street' && !act) giveGift(who);
        const c = clipFrom(ids, lastClip.current);
        if (c) speak(c, who);
    }

    function onHerDown(e: React.PointerEvent) {
        try { (e.target as Element).setPointerCapture?.(e.pointerId); } catch { /* synthetic pointer */ }
        const p = svgPoint(e.clientX, e.clientY);
        const cur = poses[scene];
        dragRef.current = { startX: p.x, startY: p.y, baseX: cur.x, baseY: cur.y, moved: false };
        setDragging(true);
    }

    // she does not stand still when a hand comes at her: she backs off and stays in the room
    const chasedAt = useRef(0);
    const corneredAt = useRef(0);

    function chase(e: React.PointerEvent) {
        if (busy.current || story || shop || alleyOpen) return;
        const p = svgPoint(e.clientX, e.clientY);
        const cur = poses[scene];
        const dx = p.x - (cur.x + 51);
        const dy = p.y - (cur.y + 50);
        const dist = Math.hypot(dx, dy);
        if (dist > 24) return;
        const now = Date.now();
        if (now - chasedAt.current < 500) return;
        chasedAt.current = now;
        const len = Math.max(0.001, dist);
        const nx = Math.max(-30, Math.min(92, cur.x - (dx / len) * 10));
        const ny = Math.max(-22, Math.min(10, cur.y - (dy / len) * 5));
        if (Math.abs(nx - cur.x) < 1 && Math.abs(ny - cur.y) < 1) {
            // nowhere left to go: she stands her ground and says so, once in a while
            if (now - corneredAt.current > 9000) {
                corneredAt.current = now;
                say(['q07', 'q09']);
            }
            return;
        }
        setPoses((c) => ({ ...c, [scene]: { x: nx, y: ny } }));
    }

    function onPointerMove(e: React.PointerEvent) {
        const d = dragRef.current;
        if (!d) { chase(e); return; }
        const p = svgPoint(e.clientX, e.clientY);
        const dx = p.x - d.startX;
        const dy = p.y - d.startY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) d.moved = true;
        // she stays inside the room: her sprite is 32 wide and 64 tall in the scene
        const nx = Math.max(-30, Math.min(92, d.baseX + dx));
        const ny = Math.max(-22, Math.min(10, d.baseY + dy));
        setPoses((cur) => ({ ...cur, [scene]: { x: nx, y: ny } }));
    }

    function onPointerUp() {
        const d = dragRef.current;
        dragRef.current = null;
        setDragging(false);
        if (!d) return;
        if (d.moved) {
            // she comes back down to the floor wherever he let go of her
            const landed = { ...poses, [scene]: { x: poses[scene].x, y: 0 } };
            setPoses(landed);
            try { localStorage.setItem(POSES_KEY, JSON.stringify(landed)); } catch { /* private mode: she just goes back next time */ }
            // being picked up and put down has its own lines
            say(['v46', 'v47', 'v62', 'v63', 'v79', 'v80', 'v96', 'v97']);
        } else if (held) {
            putDown();
        } else {
            talk();
        }
    }

    const showSpots = typeof location !== 'undefined' && /[?&]spots=1/.test(location.search);
    // a scene in progress owns the interaction; when it ends the world is his again
    const sceneBusy = !!story && !story.done;

    // a shop is in the street, so the street is what you see while you buy
    const scene: SceneName = shop
        ? 'street'
        : story
        ? storiesOf()[story.id].place
        : sit.place === 'bedroom' ? 'bedroom'
            : sit.place === 'kitchen' ? 'kitchen'
                : sit.place === 'study' ? 'study'
                    : sit.place === 'street' || sit.place === 'market' || sit.place === 'roof' ? 'street'
                        : 'room';

    const reduceMotion = typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

    React.useEffect(() => {
        if (reduceMotion || scene !== 'street') return;
        const id = window.setInterval(() => setPetT((t) => t + 1), 700);
        return () => window.clearInterval(id);
    }, [reduceMotion, scene]);

    // the cat runs, the dog runs after her: both stay on the pavement and never
    // wander into the people standing there
    const pets = scene === 'street'
        ? { catX: 58 + 12 * Math.sin(petT * 0.9), dogX: 72 + 12 * Math.sin(petT * 0.9 - 0.7), bob: Math.abs(Math.sin(petT * 1.8)) * 2 }
        : null;

    function onPet(who: 'cat' | 'dog') {
        if (busy.current) return;
        if (who === 'cat') { remember('لمست القطة'); say(['s21', 'k08']); }
        else { remember('لمست الكلب'); say(['k08', 'q08']); }
    }

    function onStone() {
        if (busy.current) return;
        // the same tap picks up the stone at home or a thing she left lying here,
        // and it keeps what it was: a bag from a shop does not turn into a stone
        const kind: CarryKind = drop && drop.scene === scene ? drop.kind : 'stone';
        const name = kind === 'stone' ? 'الحجر' : 'حاجة من الدكان';
        setHeld(true);
        setCarryKind(kind);
        setCarryName(name);
        setDrop(null);
        try {
            localStorage.removeItem(DROP_KEY);
            localStorage.setItem(CARRY_KEY, kind === 'stone' ? 'stone' : JSON.stringify({ kind, name }));
        } catch { /* private mode */ }
        remember(kind === 'stone' ? 'شلت الحجر' : 'شلت حاجة من الدكان');
        // she takes it and keeps it: her own lines about a thing that is hers
        say(['q03', 'q06']);
    }

    // she puts it down where she stands, and that spot is remembered
    function putDown() {
        if (busy.current) return;
        const d: Drop = { scene, x: Math.round(poses[scene].x + 9), y: 58, kind: carryKind };
        setHeld(false);
        setDrop(d);
        try { localStorage.setItem(DROP_KEY, JSON.stringify(d)); localStorage.removeItem(CARRY_KEY); } catch { /* private mode */ }
        remember('حطيت الحجر');
        say(['q06']);
    }


    function saveGifts(next: Gift[]) {
        setGifts(next);
        try { localStorage.setItem(GIFTS_KEY, JSON.stringify(next)); } catch { /* private mode */ }
    }

    function saveBroken(next: string[]) {
        setBroken(next);
        try { localStorage.setItem(BROKEN_KEY, JSON.stringify(next)); } catch { /* private mode */ }
    }

    // a neighbour brings the next thing the old house had, one at a time
    function giveGift(from: string) {
        const owned = new Set([...gifts.map((g) => g.item), ...broken]);
        const next = decor().find((d) => !owned.has(d.id));
        if (!next) return;
        saveGifts([...gifts, { item: next.id, from, placed: null, slot: gifts.length % 4 }]);
        remember('جابولي ' + next.name);
        setGiftNotice(from + ' جابلك ' + next.name + '. حطّه من أغراض البيت.');
        window.setTimeout(() => setGiftNotice(null), 9000);
    }

    // moving a thing again is one tap, no hidden gesture
    function placeGift(i: number, room: SceneName | null, slot?: number) {
        const g = gifts[i];
        if (!g) return;
        saveGifts(gifts.map((x, k) => (k === i ? { ...x, placed: room, slot: typeof slot === 'number' ? slot : x.slot } : x)));
        say(['q06']);
    }

    // tapping a thing in the room opens the choice on the thing itself, and she says
    // her line about it: move it round the four slots, break it, or leave it alone
    function touchGift(i: number, x: number, y: number) {
        const g = gifts[i];
        if (!g) return;
        setGiftMenu({ i, x, y });
        const d = decor().find((x2) => x2.id === g.item);
        remember('شافت ' + decorName(g.item));
        if (d && d.clip) {
            playSeq([{ ids: [g.item], who: 'سيلينا', data: 'audio/decor/' + d.clip, text: d.text ?? '' }]);
            return;
        }
        // nothing recorded for this one yet: she still answers, with a line she has
        say(['q03', 'q06']);
    }

    // حرّكها: the same rule أغراض البيت uses, round the four slots of this room
    function moveGift() {
        if (!giftMenu) return;
        const g = gifts[giftMenu.i];
        if (!g) { setGiftMenu(null); return; }
        placeGift(giftMenu.i, g.placed, (g.slot + 1) % 4);
        setGiftMenu(null);
    }

    // اكسرها: it leaves the room, it leaves his list, and it never comes back
    function breakGift() {
        if (!giftMenu) return;
        const g = gifts[giftMenu.i];
        setGiftMenu(null);
        // only a thing that is actually standing in a room can be broken
        if (!g || g.placed === null) return;
        const name = decorName(g.item);
        saveGifts(gifts.filter((_, k) => k !== giftMenu.i));
        saveBroken([...broken, g.item]);
        remember('كسرت ' + name);
        // she takes the floor for this one, even if she was mid-sentence about it
        busy.current = false;
        const a = audio.current;
        if (a) a.pause();
        const clip = clipFrom(['an07', 'an08', 'an11', 'an05'], lastClip.current);
        if (clip) speak(clip);
        else setBubble('سيلينا: كسرتها؟ خلاص، مش هجيبها تاني.');
    }

    // the old page had her patience run out: five pokes and she explodes
    const pokes = useRef<{ n: number; at: number }>({ n: 0, at: 0 });

    // she tells a story by herself: one of her own recorded stories, start to end
    function tellStory() {
        if (busy.current) return;
        const pool = storyPool().filter((id) => id);
        if (!pool.length) { say(['k07']); return; }
        const id = pool[Math.floor(Math.random() * pool.length)];
        playSeq([{ ids: [id] }]);
    }

    function listen() {
        if (busy.current) return;
        type SR = new () => {
            lang: string; interimResults: boolean; maxAlternatives: number;
            onresult: ((e: { results: { 0: { 0: { transcript: string } } } }) => void) | null;
            onerror: (() => void) | null;
            start: () => void;
        };
        const w = window as unknown as { SpeechRecognition?: SR; webkitSpeechRecognition?: SR };
        const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
        if (!Ctor) {
            // no microphone access on this browser: say it instead of pretending
            setBubble('سيلينا: المتصفح ده ما بيسمعنيش. اكتبلي أو دوس كلّمها.');
            return;
        }
        const r = new Ctor();
        r.lang = 'ar-EG';
        r.interimResults = false;
        r.maxAlternatives = 1;
        setBubble('سيلينا: سامعة…');
        r.onresult = () => { playSeq([{ ids: ['t02', 't18', 't15'] }]); };
        r.onerror = () => { setBubble('سيلينا: ما سمعتش حاجة، جرّب تاني.'); };
        try { r.start(); } catch { setBubble('سيلينا: المايك مش راضي يفتح.'); }
    }

    function openAlley() {
        if (busy.current) return;
        setStory(null);
        setShop(null);
        setAlleyOpen(true);
        setQuote(null);
        setBubble('سيلينا: ناس الحارة.');
    }

    // a tap gives the next real line from that person, and says where it came from
    function showQuote(id: string) {
        const c = creators().find((x) => x.id === id);
        if (!c || !c.lines.length) return;
        let turn = (quoteTurn.current[id] ?? 0) % c.lines.length;
        let line = c.lines[turn];
        // a crude line is never the first thing out of his mouth when he is tapped
        if (turn === 0 && (line as { crude?: boolean }).crude) {
            const clean = c.lines.findIndex((l) => !(l as { crude?: boolean }).crude);
            if (clean >= 0) { turn = clean; line = c.lines[clean]; }
        }
        quoteTurn.current[id] = turn + 1;
        const clip = (line as { clip?: string }).clip;
        // the reading tag rides on the quote itself: a clip line must say, next to the
        // source tag, that this is a voice from Selina's world reading his written words
        setQuote({ name: c.name, text: line.text, src: line.src, note: c.note, reader: (c as { reader?: string }).reader, clip });
        if (clip) {
            playSeq([{ ids: [c.id], who: c.name, data: 'audio/creators/' + clip, text: line.text }]);
        } else {
            setBubble(c.name + ': ' + line.text);
        }
    }

    function talk() {
        if (busy.current) return;
        const now = Date.now();
        if (now - pokes.current.at > 6000) pokes.current.n = 0;
        pokes.current.at = now;
        pokes.current.n += 1;
        if (pokes.current.n >= 5) {
            pokes.current.n = 0;
            setMood('annoyed');
            say(['a01', 'a02', 'a03', 'a04']);
            return;
        }
        if (pokes.current.n >= 3) {
            setMood('annoyed');
            say(['v53', 'v55', 'v56', 'v70', 'an05']);
            return;
        }
        setMood('neutral');
        // Her own tap lines, unchanged from the old build: same clips, same words.
        remember('لعبت مع سيلينا');
        const t = tapVoice(lastClip.current);
        if (t) speak(t);
    }

    const shown = useRef<SceneName | null>(null);
    if (shown.current !== scene) {
        shown.current = scene;
        // a new room starts with that room's own caption, not the last room's line
        setMood('neutral');
        setTimeout(() => setBubble(CAPTION[scene]), 0);
    }

    if (typeof document !== 'undefined') {
        document.documentElement.dataset.bnPlace = scene;
        document.documentElement.dataset.bnBuild = BUILD;
        document.documentElement.dataset.bnStory = story ? story.id + ':' + story.beat + (story.done ? ':done' : '') : 'none';
    }

    if (!ready) {
        return (
            <div className="win">
                <div className="bar"><span>بيت سيلينا</span><span className="ver">نسخة {BUILD}</span><span className="dots"><i></i><i></i><i></i></span></div>
                <div className="body"><p className="cap">{loadErr ? 'ملف الكلام ما اتحمّلش (' + loadErr + ')' : 'بتحمّل…'}</p></div>
            </div>
        );
    }

    return (
        <div className="win">
            <div className="bar"><span>بيت سيلينا</span><span className="ver">نسخة {BUILD}</span><span className="dots"><i></i><i></i><i></i></span></div>
            <div className="body">
                <Room sc={sc} scene={scene} mood={mood} spots={spotsOf(scene)} people={scene === 'street' ? (alleys()[alleyIdx]?.people ?? peopleOf(scene)) : peopleOf(scene)} pets={pets} held={held} drop={drop} carryKind={carryKind} onDrop={onStone} giftsHere={gifts.filter((g) => g.placed === scene).map((g) => ({ g, i: gifts.indexOf(g) }))} onGift={touchGift} inert={sceneBusy} lampOn={lampOn} clock={scene === 'study' && focusStart !== null && focusLeft > 0 ? mmss(focusLeft) : null} tint={scene === 'street' ? alleys()[alleyIdx]?.tint : undefined} onPet={onPet} onStone={onStone} showSpots={showSpots}
                    onSpot={say} pos={poses[scene]} dragging={dragging} svgRef={svgRef}
                    onHerDown={onHerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} />
                {callback && (
                    <p className="remember">{callback}</p>
                )}
                {alleyOpen ? (
                    <>
                        <p className="sit">ناس من الشارع، بكلامهم المكتوب زي ما هو، ومكتوب جنبه مصدره. الكلام كلامهم، والصوت اللي بيقراه صوت سيلينا، مش صوتهم.</p>
                        <div className="row">
                            {creators().filter((c) => c.lines.length > 0).map((c) => (
                                <button key={c.id} className="btn tiny" onClick={() => showQuote(c.id)}>{c.name}</button>
                            ))}
                        </div>
                        {quote && (
                            <div className="quote-wrap">
                            {quote.name.includes('ضياء') && <DiaaPortrait />}
                            <p className="sit">
                                {(quote as { clip?: string }).clip ? (quote.reader ?? 'سيلينا بتقرا كلامه المكتوب') + ' · ' : ''}
                                {quote.note ? quote.note + ' · ' : ''}المصدر: {quote.src}
                            </p>
                            </div>
                        )}
                        <div className="row">
                            <button className="btn" onClick={() => { setAlleyOpen(false); setQuote(null); }}>قفل</button>
                        </div>
                    </>
                ) : shop ? (
                    shop.kind ? (
                        <>
                            <p className="sit">{shops().find((s) => s.kind === shop.kind)?.name}، صاحبه {shops().find((s) => s.kind === shop.kind)?.keeper}. دوس على اللي يعجبك وهي هتشيله في السلة، ومفيش فلوس حقيقية هنا.</p>
                            <div className="row">
                                {shopItems(shop.kind).map((it) => (
                                    <button key={it.id} className="btn tiny" onClick={() => buy(it)}>{it.name} · {it.price}</button>
                                ))}
                            </div>
                            <div className="row">
                                <button className="btn p" onClick={closeShop}>خلصت</button>
                                <button className="btn" aria-live="polite">السلة: {shop.basket.length} · {shop.basket.reduce((n, i) => n + i.price, 0)} جنيه</button>
                            </div>
                        </>
                    ) : (
                        <>
                            <p className="sit">دكاكين الشارع. دوس على دكان تسمع صاحبه وأنت بتشتري.</p>
                            <div className="row">
                                {shops().map((sh) => (
                                    <button key={sh.kind} className="btn tiny" onClick={() => enterShop(sh)}>{sh.name}</button>
                                ))}
                            </div>
                            <div className="row">
                                <button className="btn" onClick={() => setShop(null)}>قفل</button>
                            </div>
                        </>
                    )
                ) : story ? (
                    <>
                        {story.done ? (
                            <p className="sit">{storiesOf()[story.id].beats[story.beat]?.end ?? 'خلصت القصة.'}</p>
                        ) : log.length ? (
                            <div className="talk">
                                {log.slice(-4).map((l, i) => (
                                    <p key={i} className={'line' + (l.who === 'سيلينا' ? ' her' : ' them')}>
                                        <b>{l.who}</b>{l.text ? ' · ' + l.text : ' · ♪'}
                                    </p>
                                ))}
                            </div>
                        ) : (
                            <p className="sit">{storiesOf()[story.id].setup}</p>
                        )}
                        <div className="row">
                            {story.done
                                ? <button className="btn p short" onClick={nextStory}>قصة</button>
                                : speaking
                                    ? <button className="btn" disabled aria-live="polite">…</button>
                                    : (storiesOf()[story.id].beats[story.beat]?.choices ?? []).map((c, i) => (
                                        <button key={i} className={'btn' + (i === 0 ? ' p' : '')} onClick={() => pick(c)}>{TEXT[c.ids[0]] ?? '...'}</button>
                                    ))}
                        </div>
                    </>
                ) : (
                    <>
                        <p className="sit">{scene === 'street' && alleys()[alleyIdx] ? alleys()[alleyIdx].name : CAPTION[scene]}</p>
                        <div className="row">
                            <button className="btn p" onClick={nextStory}>قصة</button>
                        </div>
                    </>
                )}
                {scene === 'street' && alleys().length > 1 && (
                    <div className="row nav">
                        {alleys().map((a, i) => (
                            <button key={a.id} className="btn tiny" aria-pressed={i === alleyIdx} onClick={() => { setAlleyIdx(i); setStory(null); setShop(null); setAlleyOpen(false); setSit((cur) => situationIn(['street', 'market', 'roof'], cur.id)); setSc(START); }}>{a.name}</button>
                        ))}
                    </div>
                )}
                <div className="row nav">
                    {([['صالة', ['door']], ['أوضة', ['bedroom']], ['مطبخ', ['kitchen']], ['مذاكرة', ['study']], ['شارع', ['street', 'market', 'roof']]] as [string, Place[]][]).map(([label, places]) => (
                        <button key={label} className="btn tiny" aria-pressed={places.includes((scene === 'room' ? 'door' : scene) as Place)} onClick={() => { setStory(null); setSit((cur) => situationIn(places, cur.id)); setSc(START); }}>{label}</button>
                    ))}
                </div>
                <div className="row">
                    {!sceneBusy && <button className="btn p" onClick={talk}>كلّمها</button>}
                    {!sceneBusy && <button className="btn short" onClick={tellStory}>حكاية</button>}
                    {!sceneBusy && <button className="btn short" onClick={listen}>مايك</button>}
                </div>
                <div className="row">
                    <button className="btn short" onClick={playRadio}>راديو</button>
                    <button className="btn short" onClick={openShop}>دكان</button>
                    {!sceneBusy && <button className="btn short" onClick={openAlley}>ناس</button>}
                    <button className="btn short" onClick={nextStory}>قصة تانية</button>
                </div>
                {scene === 'study' && <p className="count">{examLine(daysToExam())}</p>}
                {scene === 'study' && (
                    <div className="row">
                        <button className="btn p" onClick={() => {
                            setFocusStart(Date.now());
                            setNowTick(Date.now());
                            // she walks to the desk and sits: the clock counts in front of her
                            const sat = { ...poses, study: { x: 55, y: -11 } };
                            setPoses(sat);
                            try { localStorage.setItem(POSES_KEY, JSON.stringify(sat)); } catch { /* private mode */ }
                        }}>
                            {focusStart === null ? 'ابدأ المذاكرة' : 'من الأول'}
                        </button>
                        <button className="btn" onClick={() => setFocusStart(null)}>
                            {focusStart === null ? 'المؤقت' : focusLeft > 0 ? mmss(focusLeft) : 'خلص الوقت'}
                        </button>
                    </div>
                )}
                {/* the memory book is reachable from every scene: it used to exist only inside صالة,
                    and it stays visible while a scene runs, because a scene's choices are no place
                    to hide the way back to her notebook */}
                <div className="row">
                    <button className="btn" onClick={() => setBook((v) => !v)}>
                        {book ? 'اقفل الدفتر' : 'كتاب الذكريات'}
                    </button>
                    {scene === 'room' && (
                        <button className="btn" onClick={() => setDecorPanel((v) => !v)}>
                            {decorPanel ? 'اقفل الأغراض' : 'أغراض البيت'}
                        </button>
                    )}
                </div>
                {giftNotice && <p className="cap book">{giftNotice}</p>}
                {scene === 'room' && decorPanel && (
                    <div className="decor-list">
                        {gifts.length === 0 ? (
                            <p className="cap book">لسه مفيش حاجة. الجيران في الشارع بيجيبوا هدايا.</p>
                        ) : gifts.map((g, i) => (
                            <div key={'giftrow' + i} className="cap book decor-row">
                                <b>{decorName(g.item)}</b>
                                <small>{g.placed ? PLACE_AR[g.placed] : 'بره'}{g.from ? ' · من ' + g.from : ''}</small>
                                <div className="row">
                                    {(['room', 'bedroom', 'kitchen', 'study'] as SceneName[]).map((r) => (
                                        <button key={r} className="btn tiny" aria-pressed={g.placed === r} onClick={() => placeGift(i, r)}>{PLACE_AR[r]}</button>
                                    ))}
                                    <button className="btn tiny" aria-pressed={g.placed === null} onClick={() => placeGift(i, null)}>بره</button>
                                </div>
                                <div className="row">
                                    <button className="btn" onClick={() => placeGift(i, g.placed, (g.slot + 1) % 4)}>مكان تاني</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {book && recent.length > 0 && (
                    <p className="cap book">آخر حاجات عملتها في الشارع: {recent.map((r) => r.k).join(' · ')}</p>
                )}
                {book && (
                    <div className="book-pages" ref={bookRef}>
                        <p className="cap book">كتاب الذكريات. كل سطر جنبه مكتوب من فين جاله.</p>
                        {notebook().map((l, i) => (
                            <p key={'nb' + i} className="cap book nb">
                                <span className="nb-text">{l.text}</span>
                                <span className="nb-src">{l.src}</span>
                            </p>
                        ))}
                    </div>
                )}
                {/* the panel speaks only when it has something the caption above does not say */}
                {bubble !== (scene === 'street' && alleys()[alleyIdx] ? alleys()[alleyIdx].name : CAPTION[scene]) && (
                    <p className="cap">{bubble}</p>
                )}
            </div>
            {/* the choice on the thing he tapped: it sits where his finger was */}
            {giftMenu && gifts[giftMenu.i] && (
                <div
                    className="gift-menu"
                    style={{
                        left: Math.min(Math.max(giftMenu.x, 92), window.innerWidth - 92),
                        top: Math.min(giftMenu.y + 20, window.innerHeight - 130),
                    }}
                >
                    <p className="gift-menu-name">{decorName(gifts[giftMenu.i].item)}</p>
                    <div className="gift-menu-btns">
                        <button className="btn tiny" onClick={moveGift}>حرّكها</button>
                        <button className="btn tiny" onClick={breakGift}>اكسرها</button>
                        <button className="btn tiny" onClick={() => setGiftMenu(null)}>سيبها</button>
                    </div>
                </div>
            )}
        </div>
    );
}

// A build-time guard: if the grammar ever collapses to nothing, fail loudly here
// rather than shipping an empty room.
if (SITUATIONS.length < 100) console.warn('situation grammar produced only', SITUATIONS.length);

createRoot(document.getElementById('root')!).render(<App />);
