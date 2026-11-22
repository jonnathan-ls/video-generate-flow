// Vida de ambiente por código (2026-11-22): água, chuva, pássaros, luz pulsando, névoa andando, brasas.
// Motivo: fundo só com pan parecia slide (prévia nota 5). Cada tomada ganha movimento próprio sem imagem nova.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';

export type Amb =
	| {kind: 'water'; y: number; color?: string} // brilhos que correm na água abaixo de y (% da altura)
	| {kind: 'rain'; heavy?: boolean}
	| {kind: 'birds'; y: number; n?: number; dir?: 1 | -1}
	| {kind: 'glow'; x: number; y: number; r?: number; color?: string; flicker?: number} // lâmpada, TV, janela, fogo distante
	| {kind: 'fog'; y: number; opacity?: number}
	| {kind: 'embers'; x: number; y: number; w?: number};

const W = 1920, H = 1080;

const Water: React.FC<{y: number; color?: string}> = ({y, color = '255,236,200'}) => {
	const f = useCurrentFrame();
	const top = (y / 100) * H;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 70}, (_, i) => {
				const yy = top + random(`wy${i}`) ** 1.6 * (H - top);
				const depth = (yy - top) / (H - top + 1);
				const len = 20 + depth * 90;
				const x = ((random(`wx${i}`) * W + f * (0.6 + depth * 1.8)) % (W + 200)) - 100;
				const a = 0.12 + 0.35 * Math.max(0, Math.sin(f * 0.11 + i * 1.7));
				return <rect key={i} x={x} y={yy} width={len} height={1.5 + depth * 2.5} rx={2} fill={`rgba(${color},${a})`} />;
			})}
		</svg>
	);
};

const Rain: React.FC<{heavy?: boolean}> = ({heavy}) => {
	const f = useCurrentFrame();
	const n = heavy ? 220 : 120;
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: n}, (_, i) => {
				const sp = 38 + random(`rs${i}`) * 22;
				const x = (random(`rx${i}`) * (W + 300) - f * 4) % (W + 300);
				const y = ((random(`ry${i}`) * H + f * sp) % (H + 120)) - 60;
				return <line key={i} x1={x} y1={y} x2={x - 9} y2={y + 46} stroke="rgba(210,220,235,0.32)" strokeWidth={1.4} />;
			})}
		</svg>
	);
};

const Birds: React.FC<{y: number; n?: number; dir?: 1 | -1}> = ({y, n = 7, dir = 1}) => {
	const f = useCurrentFrame();
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: n}, (_, i) => {
				const x0 = random(`bx${i}`) * W * 0.5;
				const x = dir > 0 ? (x0 + f * (3.2 + i * 0.25)) % (W + 200) - 100 : W - ((x0 + f * (3.2 + i * 0.25)) % (W + 200)) + 100;
				const yy = (y / 100) * H + (random(`by${i}`) - 0.5) * 120 + Math.sin(f * 0.05 + i) * 10;
				const s = 9 + random(`bs${i}`) * 7;
				const flap = Math.sin(f * 0.55 + i * 2) * s * 0.6;
				return <path key={i} d={`M${x - s},${yy - flap} Q${x - s / 2},${yy - 2} ${x},${yy} Q${x + s / 2},${yy - 2} ${x + s},${yy - flap}`} stroke="rgba(25,20,18,0.75)" strokeWidth={2.2} fill="none" />;
			})}
		</svg>
	);
};

const Glow: React.FC<{x: number; y: number; r?: number; color?: string; flicker?: number}> = ({x, y, r = 260, color = '255,206,140', flicker = 0.25}) => {
	const f = useCurrentFrame();
	const k = 1 - flicker + flicker * (0.5 + 0.5 * Math.sin(f * 0.37) * Math.sin(f * 0.13 + 1.3)) + (random(`g${Math.floor(f / 3)}`) - 0.5) * flicker * 0.4;
	return (
		<AbsoluteFill style={{background: `radial-gradient(circle ${r}px at ${x}% ${y}%, rgba(${color},${0.42 * k}) 0%, rgba(${color},${0.16 * k}) 45%, rgba(${color},0) 100%)`, mixBlendMode: 'screen'}} />
	);
};

const Fog: React.FC<{y: number; opacity?: number}> = ({y, opacity = 0.35}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{opacity}}>
			{[0, 1, 2].map((i) => (
				<div key={i} style={{position: 'absolute', top: `${y - 12 + i * 7}%`, left: `${-40 + ((f * (0.35 + i * 0.15) + i * 600) % 2400) / 19.2 - 60}%`, width: '120%', height: '22%', borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(225,228,230,0.55) 0%, rgba(225,228,230,0) 70%)', filter: 'blur(18px)'}} />
			))}
		</AbsoluteFill>
	);
};

const Embers: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 300}) => {
	const f = useCurrentFrame();
	return (
		<svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 40}, (_, i) => {
				const life = 90 + random(`el${i}`) * 60;
				const t = ((f + random(`eo${i}`) * life) % life) / life;
				const xx = (x / 100) * W + (random(`ex${i}`) - 0.5) * w + Math.sin(t * 6 + i) * 25;
				const yy = (y / 100) * H - t * 420;
				return <circle key={i} cx={xx} cy={yy} r={1.5 + random(`er${i}`) * 2.5} fill={`rgba(255,${150 + Math.round(random(`ec${i}`) * 80)},70,${(1 - t) * 0.9})`} />;
			})}
		</svg>
	);
};

export const Ambient: React.FC<{list?: Amb[]}> = ({list}) => (
	<>
		{(list ?? []).map((a, i) => {
			switch (a.kind) {
				case 'water': return <Water key={i} y={a.y} color={a.color} />;
				case 'rain': return <Rain key={i} heavy={a.heavy} />;
				case 'birds': return <Birds key={i} y={a.y} n={a.n} dir={a.dir} />;
				case 'glow': return <Glow key={i} x={a.x} y={a.y} r={a.r} color={a.color} flicker={a.flicker} />;
				case 'fog': return <Fog key={i} y={a.y} opacity={a.opacity} />;
				case 'embers': return <Embers key={i} x={a.x} y={a.y} w={a.w} />;
				default: return null;
			}
		})}
	</>
);
