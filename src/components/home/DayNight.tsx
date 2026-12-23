"use client";

import { type CSSProperties, useState } from "react";
import { asset } from "@/utils/asset";

interface DayNightProps {
	label: string;
	nightAlt: string;
	dayAlt: string;
}

const START = 56;

/** One page, by day on the left of the knob and by night on the right. */
export function DayNight({ label, nightAlt, dayAlt }: DayNightProps) {
	const [value, setValue] = useState(START);
	const [touched, setTouched] = useState(false);

	return (
		<div
			className={`daynight${touched ? "" : " intro"}`}
			style={{ "--v": value / 100 } as CSSProperties}
		>
			<div className="screen">
				<img
					src={asset("/assets/home/night.webp")}
					width={2064}
					height={1390}
					fetchPriority="high"
					alt={nightAlt}
				/>
				<div className="day">
					<img
						src={asset("/assets/home/day.webp")}
						width={2064}
						height={1390}
						fetchPriority="high"
						alt={dayAlt}
					/>
				</div>
				<input
					id="lamp"
					type="range"
					min={0}
					max={100}
					value={value}
					autoComplete="off"
					aria-label={label}
					onChange={(event) => {
						setTouched(true);
						setValue(Number(event.target.value));
					}}
				/>
				<div className="rule">
					<span className="knob">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
						</svg>
					</span>
				</div>
			</div>
		</div>
	);
}
