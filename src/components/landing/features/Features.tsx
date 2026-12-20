import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section } from "@/components/ui/section";
import { type Feature, getFeatures } from "@/lib/content";
import { getIcon } from "@/utils/icons";

const SIZE = {
	normal: "",
	wide: "md:col-span-2",
	tall: "md:row-span-2",
} as const;

// Bars of a recording, fixed so the picture never changes between visits.
const WAVE = [
	6, 14, 22, 12, 30, 40, 26, 18, 34, 46, 38, 20, 12, 28, 44, 52, 36, 24, 16, 30,
	42, 34, 22, 14, 26, 38, 30, 18, 10, 20, 32, 24, 14, 8,
];

async function Visual({ feature }: { feature: Feature }) {
	const t = await getTranslations("features");
	if (feature.image) {
		return (
			<div
				className={`mt-6 overflow-hidden rounded-t-card border border-b-0 border-line bg-white ${
					feature.size === "tall" ? "h-full" : ""
				}`}
			>
				<SafeImage
					src={feature.image}
					alt={feature.alt ?? ""}
					loading="lazy"
					decoding="async"
					className={`w-full object-top ${
						feature.fit === "natural"
							? "h-auto object-cover p-3"
							: feature.size === "tall"
								? "h-72 object-contain md:h-full"
								: "bento-img h-56 object-cover md:h-64"
					}`}
				/>
			</div>
		);
	}
	if (feature.visual === "wave") {
		return (
			<div className="mt-6 rounded-card border border-line bg-sunken p-4">
				<p className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[var(--original)]">
					<span className="h-2 w-2 rounded-full bg-[var(--original)]" />
					{t("recording")}
					<span className="meta">00:12:48</span>
				</p>
				<div aria-hidden className="flex h-14 items-center gap-[3px]">
					{WAVE.map((h, i) => (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: fixed decorative list
							key={i}
							className={`w-full rounded-full ${i < 22 ? "bg-accent" : "bg-ink-3/40"}`}
							style={{ height: `${h + 4}px` }}
						/>
					))}
				</div>
			</div>
		);
	}
	if (feature.visual === "formats") {
		const formats = t.raw("formats") as {
			open: string;
			export: string;
			in: string[];
			out: string[];
		};
		return (
			<div className="mt-6 space-y-3">
				{[
					{ label: formats.open, items: formats.in },
					{ label: formats.export, items: formats.out },
				].map((row) => (
					<div key={row.label}>
						<p className="mb-2 text-xs uppercase tracking-[0.12em] text-ink-3">
							{row.label}
						</p>
						<ul className="flex flex-wrap gap-1.5">
							{row.items.map((item) => (
								<li
									key={item}
									className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink"
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		);
	}
	return null;
}

export async function Features() {
	const [t, items] = await Promise.all([
		getTranslations("features"),
		getFeatures(),
	]);
	if (!items.length) return null;

	return (
		<Section id="features" title={t("title")} lead={t("lead")} stacked>
			<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
				{items.map((feature, i) => {
					const Icon = getIcon(feature.icon);
					const pictured = Boolean(feature.image);
					return (
						<Reveal
							as="article"
							key={feature.title}
							index={i % 3}
							className={`card flex flex-col overflow-hidden px-6 pt-6 shadow-soft ${
								pictured ? "" : "pb-6"
							} ${SIZE[feature.size ?? "normal"]}`}
						>
							<span className="mb-4 flex h-10 w-10 items-center justify-center rounded-control bg-sunken">
								<Icon
									aria-hidden
									className="h-5 w-5 text-accent"
									strokeWidth={1.75}
								/>
							</span>
							<h3 className="mb-2 text-lg font-medium tracking-tight text-ink">
								{feature.title}
							</h3>
							<p className="text-[15px] leading-relaxed text-ink-2">
								{feature.description}
							</p>
							<div
								className={
									feature.size === "tall"
										? "flex min-h-0 flex-1 flex-col"
										: "mt-auto"
								}
							>
								<Visual feature={feature} />
							</div>
						</Reveal>
					);
				})}
			</div>
		</Section>
	);
}
