"use client";

import { useEffect } from "react";
import "./globals.css";
import "./night-desk.css";

// Replaces the root layout, so there is no intl provider here: the text is fixed.
export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<html lang="en">
			<body>
				<main className="flex min-h-svh flex-col items-center justify-center px-5 text-center">
					<h1 className="mb-4 text-5xl">Something went wrong</h1>
					<p className="mb-8 max-w-sm text-base leading-relaxed text-ink-2">
						The page failed to load. Try again in a moment.
					</p>
					<button type="button" onClick={reset} className="get">
						Try again
					</button>
				</main>
			</body>
		</html>
	);
}
