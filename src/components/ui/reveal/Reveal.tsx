"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
	children: React.ReactNode;
	className?: string;
	/** Position in a row: each step waits a little longer. */
	index?: number;
	as?: "div" | "li" | "figure" | "article";
}

// Fades in once when it scrolls into view, then never moves again.
export function Reveal({
	children,
	className = "",
	index = 0,
	as: Tag = "div",
}: RevealProps) {
	const ref = useRef<HTMLElement>(null);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-in");
						observer.unobserve(entry.target);
					}
				}
			},
			{ rootMargin: "0px 0px -8% 0px" },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<Tag
			ref={ref as React.Ref<never>}
			className={`reveal ${className}`}
			style={{ "--i": index } as React.CSSProperties}
		>
			{children}
		</Tag>
	);
}
