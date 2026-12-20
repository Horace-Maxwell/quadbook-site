import { getTranslations } from "next-intl/server";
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
		<Section id="devices" title={t("title")} stacked>
			<div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
				{items.map(({ src, caption, wide }) => (
					<figure key={src} className={wide ? "md:col-span-2" : ""}>
						<SafeImage
							src={src}
							alt={caption}
							loading="lazy"
							decoding="async"
							className="w-full rounded-card border border-line bg-surface object-cover"
						/>
						<figcaption className="mt-3 text-sm text-ink-2">
							{caption}
						</figcaption>
					</figure>
				))}
			</div>
		</Section>
	);
}
