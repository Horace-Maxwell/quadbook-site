"use client";

import { type ReactNode, useEffect, useRef } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Goes to the page a card came from, and draws its highlighter line once more. */
export function returnToSource() {
	const sheet = document.getElementById("return");
	if (!sheet) return;
	sheet.classList.remove("jump");
	void sheet.offsetWidth;
	sheet.classList.add("jump");
	sheet.querySelector("h3")?.focus({ preventScroll: true });
	sheet.querySelector<HTMLElement>(".tab")?.click();
}

/**
 * The four sheets lie on each other like the dividers of a ring binder. This marks the ones that are covered,
 * and brings a sheet out when its tab is pressed or a control on it gets the focus.
 */
export function Deck({ children }: { children: ReactNode }) {
	const list = useRef<HTMLOListElement>(null);

	useEffect(() => {
		const deck = list.current;
		if (!deck) return;
		const sheets = [...deck.children] as HTMLElement[];
		const stop = new AbortController();
		const { signal } = stop;
		const px = (value: string) => Number.parseFloat(value) || 0;
		const first = () => getComputedStyle(sheets[0]);
		const stacked = () => first().position === "sticky";
		const stick = () => px(first().top);

		// Where a sheet lies in the page when nothing is stuck.
		const home = (index: number) =>
			sheets
				.slice(0, index)
				.reduce(
					(y, sheet) =>
						y + sheet.offsetHeight + px(getComputedStyle(sheet).marginBottom),
					deck.getBoundingClientRect().top +
						scrollY +
						px(getComputedStyle(deck).paddingTop),
				);
		const go = (index: number) =>
			scrollTo({
				top: home(index) - (stacked() ? stick() : 64),
				behavior: calm() ? "auto" : "smooth",
			});

		const look = () => {
			const on = stacked();
			const at = on ? stick() : 0;
			sheets.forEach((sheet, index) => {
				const next = sheets[index + 1];
				const past = on && !!next && next.getBoundingClientRect().top < at + 90;
				sheet.classList.toggle("past", past);
			});
		};
		let due = 0;
		const later = () => {
			due ||= requestAnimationFrame(() => {
				due = 0;
				look();
			});
		};
		addEventListener("scroll", later, { passive: true, signal });
		addEventListener("resize", later, { signal });
		look();

		sheets.forEach((sheet, index) => {
			sheet.querySelector(".tab")?.addEventListener(
				"click",
				(event) => {
					event.preventDefault();
					go(index);
				},
				{ signal },
			);
		});

		// A control that gets the focus while the next sheet lies over it is brought out: it is inside the window,
		// so the browser does not scroll. One frame later, so that a scroll of the browser's own comes first.
		const uncover = (target: Element) => {
			const index = sheets.findIndex((sheet) => sheet.contains(target));
			const tab = sheets[index + 1]?.querySelector(".tab");
			if (index < 0 || !tab || !stacked()) return;
			if (target.classList.contains("tab")) return;
			const covered =
				tab.getBoundingClientRect().top <
				target.getBoundingClientRect().bottom + 6;
			if (covered) go(index);
		};
		// Coming back to the window gives the focus again, but nothing moves then.
		let away: Element | null = null;
		addEventListener(
			"blur",
			() => {
				away = document.activeElement;
			},
			{ signal },
		);
		document.addEventListener(
			"focusin",
			({ target }) => {
				const again = target === away;
				away = null;
				if (!again && target instanceof Element) {
					requestAnimationFrame(() => uncover(target));
				}
			},
			{ signal },
		);

		return () => {
			stop.abort();
			cancelAnimationFrame(due);
		};
	}, []);

	return (
		<ol className="deck" ref={list}>
			{children}
		</ol>
	);
}
