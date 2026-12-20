"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";

export interface SpringCopy {
	kicker: string;
	title: string;
	mass: string;
	stiffness: string;
	original: string;
	trial: string;
	play: string;
	pause: string;
	reset: string;
	slow: string;
	chartLabel: string;
	note: string;
}

// The sample lesson's spring: 0.5 kg on 200 N/m, pulled 4 cm and released.
const M0 = 0.5;
const K0 = 200;
const START = { m: 2, k: 200 };
const SPEED = 0.25;
const WINDOW = 1.5; // seconds of motion on the chart

const period = (m: number, k: number) => 2 * Math.PI * Math.sqrt(m / k);
const displacement = (t: number, m: number, k: number) =>
	Math.cos(Math.sqrt(k / m) * t);

// Chart geometry inside the 640 × 360 viewBox.
const CX0 = 56;
const CX1 = 620;
const CY = 262;
const CA = 72;
const tx = (t: number) => CX0 + (t / WINDOW) * (CX1 - CX0);

function curve(m: number, k: number) {
	const steps = 720;
	let d = "";
	for (let i = 0; i <= steps; i++) {
		const t = (i / steps) * WINDOW;
		const y = CY - displacement(t, m, k) * CA;
		d += `${i ? "L" : "M"}${tx(t).toFixed(1)} ${y.toFixed(1)}`;
	}
	return d;
}

// A zigzag spring from the wall to the block.
function spring(x0: number, x1: number, y: number) {
	const coils = 12;
	const lead = 10;
	const span = (x1 - x0 - lead * 2) / (coils * 2);
	let d = `M${x0} ${y} L${x0 + lead} ${y}`;
	for (let i = 0; i < coils * 2; i++) {
		d += ` L${(x0 + lead + span * (i + 0.5)).toFixed(1)} ${y + (i % 2 ? 8 : -8)}`;
	}
	return `${d} L${x1 - lead} ${y} L${x1} ${y}`;
}

const REST = 300; // block's left edge at equilibrium
const PULL = 70; // pixels for the 4 cm amplitude
const WALL = 40;
// The chart is white paper in both themes, so its colours stay fixed.
const RED = "#c8483a";
const BLUE = "#2a56c6";

export function SpringDemo({ copy }: { copy: SpringCopy }) {
	const [m, setM] = useState(START.m);
	const [k, setK] = useState(START.k);
	const [time, setTime] = useState(0);
	const [playing, setPlaying] = useState(false);
	const frame = useRef(0);
	const massId = useId();
	const stiffId = useId();

	useEffect(() => {
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		setPlaying(!calm);
	}, []);

	useEffect(() => {
		if (!playing) return;
		let last = performance.now();
		const tick = (now: number) => {
			const dt = Math.min(now - last, 64) / 1000;
			last = now;
			setTime((t) => (t + dt * SPEED) % WINDOW);
			frame.current = requestAnimationFrame(tick);
		};
		frame.current = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame.current);
	}, [playing]);

	const t0 = period(M0, K0);
	const t1 = period(m, k);
	const blocks = [
		{
			y: 44,
			x: displacement(time, M0, K0),
			label: copy.original,
			dashed: true,
		},
		{ y: 112, x: displacement(time, m, k), label: copy.trial, dashed: false },
	];

	return (
		<div className="card flex h-full flex-col overflow-hidden shadow-float">
			<div className="flex items-center justify-between border-b border-line px-5 py-3">
				<p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-3">
					{copy.kicker}
				</p>
				<div className="flex items-center gap-1">
					<button
						type="button"
						onClick={() => setPlaying((p) => !p)}
						aria-pressed={playing}
						className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-ink-2 hover:bg-sunken"
					>
						{playing ? (
							<FiPause aria-hidden className="h-3.5 w-3.5" />
						) : (
							<FiPlay aria-hidden className="h-3.5 w-3.5" />
						)}
						{playing ? copy.pause : copy.play}
					</button>
					<button
						type="button"
						onClick={() => {
							setM(START.m);
							setK(START.k);
							setTime(0);
						}}
						className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-ink-2 hover:bg-sunken"
					>
						<FiRotateCcw aria-hidden className="h-3.5 w-3.5" />
						{copy.reset}
					</button>
				</div>
			</div>

			<div className="flex flex-1 flex-col gap-5 p-5 md:p-7">
				<div className="flex items-baseline justify-between gap-4">
					<p className="text-xl font-semibold tracking-tight text-ink">
						{copy.title}
					</p>
					<p className="meta">{copy.slow}</p>
				</div>

				<svg
					viewBox="0 0 640 360"
					role="img"
					aria-label={copy.chartLabel}
					className="w-full rounded-card border border-line bg-white text-[#1d3147]"
				>
					{/* Wall */}
					<rect x={WALL - 8} y="14" width="8" height="136" fill="#d5dbe4" />
					<line
						x1={WALL}
						y1="14"
						x2={WALL}
						y2="150"
						stroke="#9aa5b4"
						strokeWidth="1.5"
					/>
					{/* Equilibrium */}
					<line
						x1={REST}
						y1="18"
						x2={REST}
						y2="146"
						stroke="#c9d1dc"
						strokeDasharray="3 4"
					/>
					{blocks.map((b) => {
						const left = REST + b.x * PULL;
						const color = b.dashed ? RED : BLUE;
						return (
							<g key={b.label}>
								<path
									d={spring(WALL, left, b.y)}
									fill="none"
									stroke={color}
									strokeWidth="2"
									strokeLinejoin="round"
								/>
								<rect
									x={left}
									y={b.y - 18}
									width="44"
									height="36"
									rx="4"
									fill={b.dashed ? "#fff" : BLUE}
									stroke={color}
									strokeWidth="2"
									strokeDasharray={b.dashed ? "5 4" : undefined}
								/>
								<text
									x={left + 22}
									y={b.y + 5}
									textAnchor="middle"
									fontSize="13"
									fontWeight="600"
									fill={b.dashed ? color : "#fff"}
								>
									{b.dashed ? M0 : m.toFixed(1)}
								</text>
								<text x="470" y={b.y + 5} fontSize="13" fill={color}>
									{b.label}
								</text>
							</g>
						);
					})}

					{/* Chart */}
					<line x1={CX0} y1={CY} x2={CX1} y2={CY} stroke="#9aa5b4" />
					<line
						x1={CX0}
						y1={CY - CA - 12}
						x2={CX0}
						y2={CY + CA + 12}
						stroke="#9aa5b4"
					/>
					<text
						x={CX1}
						y={CY + 18}
						fontSize="12"
						textAnchor="end"
						fill="#5f6b7d"
					>
						t (s)
					</text>
					<text
						x={CX0 - 8}
						y={CY - CA - 14}
						fontSize="12"
						textAnchor="end"
						fill="#5f6b7d"
					>
						x
					</text>
					{[0.5, 1, 1.5].map((s) => (
						<g key={s}>
							<line
								x1={tx(s)}
								y1={CY - 4}
								x2={tx(s)}
								y2={CY + 4}
								stroke="#9aa5b4"
							/>
							<text
								x={tx(s)}
								y={CY + 18}
								fontSize="11"
								textAnchor="middle"
								fill="#5f6b7d"
							>
								{s}
							</text>
						</g>
					))}
					<path
						d={curve(M0, K0)}
						fill="none"
						stroke={RED}
						strokeWidth="2"
						strokeDasharray="6 5"
					/>
					<path d={curve(m, k)} fill="none" stroke={BLUE} strokeWidth="2.5" />
					<line
						x1={tx(time)}
						y1={CY - CA - 10}
						x2={tx(time)}
						y2={CY + CA + 10}
						stroke="#1d3147"
						strokeOpacity="0.25"
					/>
					<circle
						cx={tx(time)}
						cy={CY - displacement(time, m, k) * CA}
						r="5"
						fill={BLUE}
					/>
				</svg>

				<div className="grid gap-4 sm:grid-cols-2">
					<label htmlFor={massId} className="block">
						<span className="mb-2 flex justify-between text-sm">
							<span className="text-ink-2">{copy.mass}</span>
							<span className="font-mono tabular-nums text-ink">
								{m.toFixed(1)} kg
							</span>
						</span>
						<input
							id={massId}
							type="range"
							min={0.1}
							max={4}
							step={0.1}
							value={m}
							aria-valuetext={`${m.toFixed(1)} kg`}
							onChange={(e) => setM(Number(e.target.value))}
							className="slider w-full"
						/>
					</label>
					<label htmlFor={stiffId} className="block">
						<span className="mb-2 flex justify-between text-sm">
							<span className="text-ink-2">{copy.stiffness}</span>
							<span className="font-mono tabular-nums text-ink">{k} N/m</span>
						</span>
						<input
							id={stiffId}
							type="range"
							min={50}
							max={800}
							step={10}
							value={k}
							aria-valuetext={`${k} N/m`}
							onChange={(e) => setK(Number(e.target.value))}
							className="slider w-full"
						/>
					</label>
				</div>

				<dl className="grid grid-cols-3 gap-2 rounded-card bg-sunken p-3 text-center">
					<div>
						<dt className="text-xs text-ink-3">{copy.original}</dt>
						<dd className="font-mono text-sm tabular-nums text-[var(--original)]">
							T = {t0.toFixed(3)} s
						</dd>
					</div>
					<div>
						<dt className="text-xs text-ink-3">{copy.trial}</dt>
						<dd className="font-mono text-sm tabular-nums text-accent">
							T = {t1.toFixed(3)} s
						</dd>
					</div>
					<div>
						<dt className="text-xs text-ink-3">T / T₀</dt>
						<dd className="font-mono text-sm tabular-nums text-ink">
							× {(t1 / t0).toFixed(2)}
						</dd>
					</div>
				</dl>

				<p className="text-xs leading-relaxed text-ink-3">{copy.note}</p>
			</div>
		</div>
	);
}
