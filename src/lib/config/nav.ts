// Hash links start with "/" so they also work from the legal pages.
export const NAV_LINKS = [
	{ id: "how", href: "/#how" },
	{ id: "screens", href: "/#screens" },
	{ id: "features", href: "/#features" },
	{ id: "faq", href: "/#faq" },
	// The app opens this address too (Settings › Feedback): never move it.
	{ id: "feedback", href: "/#feedback" },
] as const;

export const LEGAL_PATHS = {
	// These addresses are in the app and in App Store Connect: never move them.
	privacy: "/privacy/",
	support: "/support/",
} as const;

export type LegalSlug = keyof typeof LEGAL_PATHS;

export const LEGAL_LINKS = (Object.keys(LEGAL_PATHS) as LegalSlug[]).map(
	(id) => ({ id, href: LEGAL_PATHS[id] }),
);
