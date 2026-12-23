"use client";

import { toggleTheme } from "@/utils/theme";

export const ThemeToggle = ({ label }: { label: string }) => (
	<button
		type="button"
		className="theme"
		aria-label={label}
		title={label}
		onClick={toggleTheme}
	>
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="8.2" />
			<path d="M12 3.8a8.2 8.2 0 0 1 0 16.4z" fill="currentColor" />
		</svg>
	</button>
);
