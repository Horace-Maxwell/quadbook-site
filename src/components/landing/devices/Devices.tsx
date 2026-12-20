import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section } from "@/components/ui/section";
import { getDeviceShots } from "@/lib/content";

// iPad and Mac screenshots: the gallery above is iPhone only.
export async function Devices() {
	const [t, items] = await Promise.all([
		getTranslations("devices"),
		getDeviceShots(),
	]);
	if (!items.length) return null;

	return (
		<Section id="devices" title={t("title")} lead={t("lead")} stacked>
			<div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
				{items.map(({ src, caption, wide }, i) => (
					<Reveal
						as="figure"
						key={src}
						index={i % 2}
						className={wide ? "md:col-span-2 md:px-[6%]" : "md:px-[8%]"}
					>
						<div className={wide ? "frame-mac" : "frame-pad"}>
							<SafeImage
								src={src}
								alt={caption}
								loading="lazy"
								decoding="async"
								width={wide ? 1800 : 1350}
								height={wide ? 1125 : 1800}
							/>
						</div>
						{wide && <div className="frame-mac-base" />}
						<figcaption className="mt-5 text-center text-sm text-ink-2">
							{caption}
						</figcaption>
					</Reveal>
				))}
			</div>
		</Section>
	);
}
