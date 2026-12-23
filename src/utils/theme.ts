// Night by default, or what the system says (globals.css). A choice made with the button is kept here.
const KEY = "theme";

export type Theme = "light" | "dark";

const systemTheme = (): Theme =>
	matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

/** Turns the page over. Choosing what the system has anyway means following the system again. */
export function toggleTheme() {
	const { dataset } = document.documentElement;
	const own = systemTheme();
	const next: Theme = (dataset.theme ?? own) === "light" ? "dark" : "light";
	if (next === own) delete dataset.theme;
	else dataset.theme = next;
	try {
		if (next === own) localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, next);
	} catch {
		// Private mode: the choice just lasts until the page closes.
	}
}

// Runs before paint, so the page never flashes in the other theme.
export const THEME_SCRIPT = `try{const t=localStorage.getItem('${KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;
