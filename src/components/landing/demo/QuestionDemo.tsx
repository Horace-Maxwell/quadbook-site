"use client";

import { useId, useState } from "react";
import {
	FiCheck,
	FiChevronRight,
	FiCornerUpLeft,
	FiRotateCcw,
	FiX,
} from "react-icons/fi";
import { SafeImage } from "@/components/ui/safe-image";

export interface QuestionCopy {
	kicker: string;
	path: string[];
	topic: string;
	prompt: string;
	from: string;
	to: string;
	factor: string;
	given: string;
	constants: string;
	placeholder: string;
	inputLabel: string;
	check: string;
	show: string;
	right: string;
	wrong: string;
	empty: string;
	explain: string;
	source: string;
	sourceCaption: string;
	sourceAlt: string;
	again: string;
	note: string;
}

const ANSWER = 2;

// "2", "2.0", "4/2" or "2:1" all count; anything within 1% of the answer is right.
function parse(raw: string): number | null {
	const text = raw.trim().replace(",", ".").replace(/\s+/g, "");
	if (!text) return null;
	const ratio = text.match(/^(-?\d*\.?\d+)[/:](-?\d*\.?\d+)$/);
	if (ratio) {
		const d = Number(ratio[2]);
		return d === 0 ? Number.NaN : Number(ratio[1]) / d;
	}
	return Number(text);
}

type State = "idle" | "empty" | "wrong" | "right" | "shown";

export function QuestionDemo({ copy }: { copy: QuestionCopy }) {
	const [value, setValue] = useState("");
	const [state, setState] = useState<State>("idle");
	const [source, setSource] = useState(false);
	const [tried, setTried] = useState(false);
	const inputId = useId();
	const solved = state === "right" || state === "shown";

	const check = (event: React.FormEvent) => {
		event.preventDefault();
		const n = parse(value);
		if (n === null) return setState("empty");
		setTried(true);
		setState(Math.abs(n - ANSWER) <= ANSWER * 0.01 ? "right" : "wrong");
	};

	const reset = () => {
		setValue("");
		setState("idle");
		setSource(false);
		setTried(false);
	};

	return (
		<div className="card flex h-full flex-col overflow-hidden shadow-float">
			<div className="flex items-center justify-between border-b border-line px-5 py-3">
				<p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-3">
					{copy.kicker}
				</p>
				{(tried || solved) && (
					<button
						type="button"
						onClick={reset}
						className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs text-ink-2 hover:bg-sunken"
					>
						<FiRotateCcw aria-hidden className="h-3.5 w-3.5" />
						{copy.again}
					</button>
				)}
			</div>

			<div className="flex flex-1 flex-col gap-5 p-5 md:p-7">
				<div className="border-l-[3px] border-accent pl-4">
					<p className="mb-2 flex flex-wrap items-center gap-1 text-xs text-ink-3">
						{copy.path.map((part, i) => (
							<span key={part} className="inline-flex items-center gap-1">
								{i > 0 && <FiChevronRight aria-hidden className="h-3 w-3" />}
								{part}
							</span>
						))}
					</p>
					<p className="mb-1 text-sm font-medium text-accent">{copy.topic}</p>
					<p className="text-xl font-semibold leading-snug tracking-tight text-ink">
						{copy.prompt}
					</p>
				</div>

				<div className="grid grid-cols-[1fr_auto_1fr] items-center rounded-card bg-sunken px-4 py-4 text-center">
					<div>
						<p className="text-xs text-ink-3">{copy.from}</p>
						<p className="text-2xl font-semibold tabular-nums text-ink">
							0.5 kg
						</p>
					</div>
					<p className="px-3 text-xs font-medium text-ink-2">
						{copy.factor}
						<span aria-hidden className="block text-lg leading-none">
							→
						</span>
					</p>
					<div>
						<p className="text-xs text-ink-3">{copy.to}</p>
						<p className="text-2xl font-semibold tabular-nums text-accent">
							2 kg
						</p>
					</div>
				</div>

				<p className="text-sm leading-relaxed text-ink-2">
					{copy.given}
					<br />
					<span className="font-mono text-[13px]">{copy.constants}</span>
				</p>

				<form onSubmit={check} className="flex gap-2">
					<label htmlFor={inputId} className="sr-only">
						{copy.inputLabel}
					</label>
					<input
						id={inputId}
						inputMode="decimal"
						autoComplete="off"
						value={value}
						disabled={solved}
						onChange={(e) => {
							setValue(e.target.value);
							if (state === "wrong" || state === "empty") setState("idle");
						}}
						placeholder={copy.placeholder}
						className="h-12 min-w-0 flex-1 rounded-control border border-line bg-surface px-4 text-base text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none disabled:opacity-70"
					/>
					<button
						type="submit"
						disabled={solved}
						className="btn-accent h-12 shrink-0 px-5 text-sm font-medium disabled:opacity-40"
					>
						{copy.check}
					</button>
				</form>

				<div aria-live="polite" className="min-h-6">
					{state === "empty" && (
						<p className="text-sm text-ink-2">{copy.empty}</p>
					)}
					{state === "wrong" && (
						<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
							<p className="inline-flex items-center gap-1.5 text-sm text-[var(--original)]">
								<FiX aria-hidden className="h-4 w-4" />
								{copy.wrong}
							</p>
							<button
								type="button"
								onClick={() => setState("shown")}
								className="text-sm font-medium text-accent underline underline-offset-4"
							>
								{copy.show}
							</button>
						</div>
					)}
					{solved && (
						<div className="rise space-y-4">
							<p className="text-[15px] leading-relaxed text-ink">
								{state === "right" && (
									<span className="mr-1.5 inline-flex items-center gap-1 font-semibold text-accent">
										<FiCheck aria-hidden className="h-4 w-4" />
										{copy.right}
									</span>
								)}
								{copy.explain}
							</p>
							{!source ? (
								<button
									type="button"
									onClick={() => setSource(true)}
									className="control inline-flex h-10 items-center gap-2 px-4 text-sm font-medium"
								>
									<FiCornerUpLeft aria-hidden className="h-4 w-4" />
									{copy.source}
								</button>
							) : (
								<figure className="rise">
									<div className="overflow-hidden rounded-card border border-line bg-white">
										<SafeImage
											src="/assets/detail/hw-period.jpg"
											alt={copy.sourceAlt}
											loading="lazy"
											className="w-full"
										/>
									</div>
									<figcaption className="mt-2 text-xs text-ink-3">
										{copy.sourceCaption}
									</figcaption>
								</figure>
							)}
							<p className="text-xs text-ink-3">{copy.note}</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
