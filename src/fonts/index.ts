import localFont from "next/font/local";

// Kept here and not loaded from anyone else's server. Both are under the SIL Open Font License, see the OFL files.
export const newsreader = localFont({
	src: "./newsreader.woff2",
	variable: "--font-newsreader",
	weight: "200 800",
	display: "swap",
	adjustFontFallback: "Times New Roman",
});

export const hanken = localFont({
	src: "./hanken-grotesk.woff2",
	variable: "--font-hanken",
	weight: "100 900",
	display: "swap",
});
