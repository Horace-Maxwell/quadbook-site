"use client";

import { type FormEvent, useRef, useState } from "react";
import type { HomeCopy } from "@/lib/content";
import { returnToSource } from "./Deck";

// "2", "2x", "×2", "2 times", "4/2" and "twice" all say the same.
export function isTwo(text: string) {
	const said = text
		.normalize("NFKC")
		.toLowerCase()
		.replace(",", ".")
		.replace(/^\s*[x×*]|(x|×|t|times)\s*$/g, "")
		.trim();
	if (/^(two|twice|doubled?|√4)$/.test(said)) return true;
	return (
		said
			.split(/[/⁄÷:]/)
			.map(Number)
			.reduce((a, b) => a / b) === 2
	);
}

/** The review card on the third sheet. It can be answered here. */
export function QuestionCard({ copy }: { copy: HomeCopy["card"] }) {
	const [guess, setGuess] = useState("");
	const [told, setTold] = useState<string | null>(null);
	const field = useRef<HTMLInputElement>(null);

	const check = (event: FormEvent) => {
		event.preventDefault();
		if (!guess.trim()) {
			setTold(copy.empty);
			field.current?.focus();
			return;
		}
		setTold(isTwo(guess) ? copy.right : copy.wrong);
	};

	return (
		<form className="card" onSubmit={check} noValidate>
			<p className="from">{copy.from}</p>
			<p className="ask" id="question">
				{copy.prompt}
			</p>
			<div className="masses">
				<div>
					{copy.before}
					<strong>0.5 kg</strong>
				</div>
				<div aria-hidden="true">→</div>
				<div>
					{copy.after}
					<strong>2 kg</strong>
				</div>
			</div>
			<div className="answer">
				<input
					ref={field}
					value={guess}
					onChange={(event) => setGuess(event.target.value)}
					inputMode="decimal"
					autoComplete="off"
					placeholder={copy.placeholder}
					aria-labelledby="question"
				/>
				<button className="b" type="submit">
					{copy.check}
				</button>
				<button
					className="b quiet"
					type="button"
					onClick={() => setTold(copy.answer)}
				>
					{copy.unknown}
				</button>
			</div>
			<div className="told" aria-live="polite">
				{told === copy.empty && copy.empty}
				{told && told !== copy.empty && (
					<>
						<p>
							<strong>{told}</strong> {copy.why}
						</p>
						<button className="b" type="button" onClick={returnToSource}>
							{copy.back}
						</button>
					</>
				)}
			</div>
			<noscript>
				<p className="told">
					{copy.answer} {copy.why}
				</p>
			</noscript>
		</form>
	);
}
