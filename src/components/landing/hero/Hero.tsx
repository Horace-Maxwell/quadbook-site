import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { FiArrowDown } from "react-icons/fi";
import { RatingStars } from "@/components/ui/rating-stars";
import { SafeImage } from "@/components/ui/safe-image";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { AppInfo } from "@/lib/app";
import { SITE } from "@/lib/config/site";
import { SpecLine } from "./SpecLine";

const staggerStyle = (i: number) => ({ "--i": i }) as React.CSSProperties;

interface HeroProps {
	app: AppInfo;
	screenshot?: string;
}

export async function Hero({ app, screenshot }: HeroProps) {
	const [t, format] = await Promise.all([
		getTranslations("hero"),
		getFormatter(),
	]);

	return (
		<section
			aria-labelledby="hero-title"
			className="flex flex-col items-center pb-16 pt-14 text-center md:pb-24 md:pt-20"
		>
			<div
				style={staggerStyle(0)}
				className="rise mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-4 shadow-soft"
			>
				<SafeImage
					src={app.logo}
					alt={t("iconAlt", { name: app.name })}
					width={28}
					height={28}
					fetchPriority="high"
					className="h-7 w-7 rounded-full object-cover"
				/>
				<span className="text-sm font-medium text-ink">{app.name}</span>
				<span aria-hidden className="hidden h-3.5 w-px bg-line sm:block" />
				<span className="hidden text-sm text-ink-2 sm:inline">
					{t("eyebrow")}
				</span>
			</div>

			{app.rating.count > 0 && (
				<div
					style={staggerStyle(1)}
					className="rise mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-ink-2"
				>
					<RatingStars rating={app.rating.score} />
					<span className="tabular-nums">
						{t("rating", {
							score: app.rating.score,
							count: format.number(app.rating.count, {
								notation: "compact",
								maximumFractionDigits: 1,
							}),
						})}
					</span>
				</div>
			)}

			<h1
				id="hero-title"
				style={staggerStyle(1)}
				className="rise mb-7 max-w-5xl text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
			>
				{t("titleLead")}{" "}
				<span className="relative inline-block whitespace-nowrap text-accent">
					{t("titleMark")}
					<svg
						aria-hidden
						className="scribble pointer-events-none absolute -bottom-[0.1em] left-[-2%] h-[0.3em] w-[104%] overflow-visible"
						viewBox="0 0 400 20"
						preserveAspectRatio="none"
					>
						<path
							d="M3 13 C 70 6, 150 4, 230 8 S 340 15, 397 6"
							fill="none"
							stroke="currentColor"
							strokeWidth="5"
							strokeLinecap="round"
							pathLength={1}
							opacity="0.6"
						/>
					</svg>
				</span>
			</h1>

			<p
				style={staggerStyle(2)}
				className="rise mb-9 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 md:text-xl"
			>
				{app.description}
			</p>

			<div
				style={staggerStyle(3)}
				className="rise mb-8 flex flex-wrap items-center justify-center gap-3"
			>
				{app.storeLinks.apple ? (
					<StoreButtons storeLinks={app.storeLinks} />
				) : (
					<p className="inline-flex h-12 items-center gap-2 rounded-control bg-ink px-5 text-sm font-medium text-bg">
						<span
							aria-hidden
							className="h-2 w-2 animate-pulse rounded-full bg-accent"
						/>
						{t("soon")}
					</p>
				)}
				<Link
					href="#try"
					className="control inline-flex h-12 items-center gap-2 px-5 text-sm font-medium"
				>
					{t("tryIt")}
					<FiArrowDown aria-hidden className="h-4 w-4" />
				</Link>
			</div>

			<ul
				style={staggerStyle(4)}
				className="rise mb-6 flex flex-wrap justify-center gap-2"
				aria-label={t("eyebrow")}
			>
				{(t.raw("facts") as string[]).map((fact) => (
					<li
						key={fact}
						className="rounded-full bg-sunken px-3 py-1 text-sm text-ink-2"
					>
						{fact}
					</li>
				))}
			</ul>

			<div style={staggerStyle(4)} className="rise mb-14 md:mb-20">
				<SpecLine
					version={app.version}
					minimumOS={app.minimumOS}
					releaseDate={app.releaseDate}
				/>
				<p className="meta mt-2">
					{t("byline", { publisher: SITE.publisher })}
				</p>
			</div>

			<div
				style={staggerStyle(5)}
				className="rise relative w-full max-w-6xl"
				role="img"
				aria-label={t("composeAlt")}
			>
				{/* Mac in the middle, iPad at the left, iPhone at the right. */}
				<div className="relative mx-auto w-[78%] pb-[9%]">
					<div className="frame-mac">
						<SafeImage
							src="/assets/wide/mac-01-spread.jpg"
							alt=""
							width={1800}
							height={1125}
							fetchPriority="high"
						/>
					</div>
					<div className="frame-mac-base" />
				</div>
				<div className="absolute bottom-0 left-0 w-[27%]">
					<div className="frame-pad">
						<SafeImage
							src="/assets/wide/ipad-13-01-worked.jpg"
							alt=""
							width={1350}
							height={1800}
						/>
					</div>
				</div>
				{screenshot && (
					<div className="absolute -bottom-[2%] right-[1%] w-[17%]">
						<div className="frame-phone">
							<SafeImage src={screenshot} alt="" width={644} height={1400} />
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
