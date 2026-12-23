import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { COLORS } from "./colors";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const inRepo = (path: string) => readFile(join(process.cwd(), path));

// satori reads neither variable fonts nor woff2, so this is one weight.
const loadFont = () => inRepo("src/fonts/newsreader-400.woff");

// satori decodes PNG and JPEG only, while the pictures are WebP.
async function toPng(path: string, width: number) {
	const png = await sharp(await inRepo(path))
		.resize({ width })
		.png()
		.toBuffer();
	return `data:image/png;base64,${png.toString("base64")}`;
}

interface OgProps {
	name: string;
	/** The part of the title before the highlighter line. */
	title: string;
	mark?: string;
	/** A picture under public/. It stands in a frame that runs off the lower edge. */
	picture?: string;
}

export async function renderOgImage({ name, title, mark, picture }: OgProps) {
	const [serif, icon, shot] = await Promise.all([
		loadFont(),
		toPng("public/icon-256.png", 128),
		picture ? toPng(picture, 1000) : null,
	]);

	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: shot ? "flex-start" : "center",
				paddingTop: shot ? 44 : 0,
				background: COLORS.night,
				color: COLORS.text,
				fontFamily: "Newsreader",
			}}
		>
			<div style={{ display: "flex", alignItems: "center", gap: 14 }}>
				<img
					src={icon}
					width={44}
					height={44}
					alt=""
					style={{ borderRadius: 10 }}
				/>
				<div style={{ fontSize: 30 }}>{name}</div>
			</div>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					marginTop: shot ? 22 : 34,
					fontSize: shot ? 64 : 96,
					lineHeight: 1.06,
					letterSpacing: -1.6,
				}}
			>
				<div>{title}</div>
				{mark && (
					<div
						style={{
							display: "flex",
							borderBottom: `6px solid ${COLORS.mark}`,
						}}
					>
						{mark}
					</div>
				)}
			</div>
			{shot && (
				<div
					style={{
						position: "absolute",
						left: 180,
						top: 284,
						width: 840,
						height: 566,
						display: "flex",
						padding: 12,
						borderRadius: 34,
						background: "#05090d",
						border: "1px solid #3a4956",
					}}
				>
					<img
						src={shot}
						alt=""
						width={814}
						height={548}
						style={{ borderRadius: 23 }}
					/>
				</div>
			)}
		</div>,
		{
			...OG_SIZE,
			fonts: [{ name: "Newsreader", data: serif, weight: 400 }],
		},
	);
}
