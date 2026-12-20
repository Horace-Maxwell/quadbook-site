// Paths under public/ need the base path when the site lives in a subfolder (GitHub Pages).
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (src: string) =>
	src.startsWith("/") && !src.startsWith(`${BASE_PATH}/`)
		? `${BASE_PATH}${src}`
		: src;
