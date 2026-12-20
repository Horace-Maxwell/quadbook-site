import { readFileSync } from "node:fs";
import { join } from "node:path";

// The app's own icon (public/icon-256.png), for the social preview images.
const ICON = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/icon-256.png")).toString("base64")}`;

export function AppMark({ size }: { size: number; rounded?: boolean }) {
	return (
		<img
			src={ICON}
			width={size}
			height={size}
			alt=""
			style={{ borderRadius: size * 0.22 }}
		/>
	);
}
