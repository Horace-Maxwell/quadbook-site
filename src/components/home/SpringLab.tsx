"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeCopy } from "@/lib/content";

// The drawing is 760 × 400. One period of the original block is PERIOD wide.
const PERIOD = 170;
const HEIGHT = 88;
const WIDTH = 680;
const LEFT = 40;
const MIDDLE = 268;
const COILS = 11;

const slow = (mass: number) => Math.sqrt(mass);
const swing = (x: number, k: number) =>
	Math.cos((2 * Math.PI * x) / (PERIOD * k));

function wave(k: number) {
	let path = "";
	for (let x = 0; x <= WIDTH; x += 5) {
		path += `${x ? "L" : "M"}${LEFT + x} ${(MIDDLE - HEIGHT * swing(x, k)).toFixed(1)}`;
	}
	return path;
}

function coil(block: number) {
	const step = (block - 76) / COILS;
	let path = "M40 77H58";
	for (let i = 0; i < COILS; i++) {
		path += `L${(58 + step * (i + 0.25)).toFixed(1)} 62L${(58 + step * (i + 0.75)).toFixed(1)} 92`;
	}
	return `${path}L${(block - 18).toFixed(1)} 77H${block.toFixed(1)}`;
}

const ORIGINAL = wave(1);

/** A block on a spring and the graph it draws. The slider changes the mass. */
export function SpringLab({ copy }: { copy: HomeCopy["lab"] }) {
	const [mass, setMass] = useState(4);
	const [time, setTime] = useState(0);
	const [running, setRunning] = useState(false);
	const [seen, setSeen] = useState(false);
	const drawing = useRef<SVGSVGElement>(null);

	useEffect(() => {
		setRunning(!matchMedia("(prefers-reduced-motion: reduce)").matches);
		if (!drawing.current) return;
		const watch = new IntersectionObserver(([entry]) =>
			setSeen(entry.isIntersecting),
		);
		watch.observe(drawing.current);
		return () => watch.disconnect();
	}, []);

	useEffect(() => {
		if (!running || !seen) return;
		// Starts again after whole periods, so the block goes on without a jump.
		const period = PERIOD * slow(mass);
		const end = Math.floor(WIDTH / period) * period;
		let last = 0;
		let frame = requestAnimationFrame(function tick(now) {
			const passed = last ? now - last : 0;
			last = now;
			setTime((t) => (t + passed * 0.13) % end);
			frame = requestAnimationFrame(tick);
		});
		return () => cancelAnimationFrame(frame);
	}, [running, seen, mass]);

	const k = slow(mass);
	const at = swing(time, k);
	const block = 330 + 120 * at;

	return (
		<div>
			<svg ref={drawing} viewBox="0 0 760 400" role="img" aria-label={copy.alt}>
				<path
					d="M40 34v72M40 106H720M40 268H720M40 158V378"
					stroke="#6C8197"
					strokeWidth="2"
					fill="none"
				/>
				<path
					d={coil(block)}
					stroke="#BECAD6"
					strokeWidth="3"
					fill="none"
					strokeLinejoin="round"
				/>
				<rect
					x={block.toFixed(1)}
					y="50"
					width="54"
					height="54"
					rx="7"
					fill="#F4D34A"
				/>
				<path
					d={ORIGINAL}
					stroke="#BECAD6"
					strokeWidth="3"
					strokeDasharray="8 8"
					fill="none"
				/>
				<path d={wave(k)} stroke="#F4D34A" strokeWidth="4" fill="none" />
				<circle
					cx={(LEFT + time).toFixed(1)}
					cy={(MIDDLE - HEIGHT * at).toFixed(1)}
					r="9"
					fill="#F4D34A"
				/>
				<text x="22" y="168" textAnchor="middle" fontStyle="italic">
					x
				</text>
				<text x="734" y="274" fontStyle="italic">
					t
				</text>
			</svg>
			<div className="ctl">
				<button type="button" onClick={() => setRunning(!running)}>
					{running ? copy.pause : copy.play}
				</button>
				<label>
					<span>{copy.mass}</span>
					<input
						className="slide"
						id="mass"
						type="range"
						min={1}
						max={4}
						step={0.25}
						value={mass}
						autoComplete="off"
						onChange={(event) => setMass(Number(event.target.value))}
					/>
				</label>
				<output htmlFor="mass">
					{copy.out
						.replace("{mass}", String(mass))
						.replace("{period}", String(Number(k.toFixed(2))))}
				</output>
			</div>
		</div>
	);
}
