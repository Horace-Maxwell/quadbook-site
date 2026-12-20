import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section } from "@/components/ui/section";
import { getSteps } from "@/lib/content";

export async function Steps() {
	const [t, items] = await Promise.all([getTranslations("steps"), getSteps()]);
	if (!items.length) return null;

	return (
		<Section id="how" title={t("title")} lead={t("lead")} stacked>
			<ol className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
				{items.map((step, i) => (
					<Reveal
						as="li"
						key={step.title}
						index={i}
						className="card group flex flex-col overflow-hidden shadow-soft"
					>
						<div className="p-6 pb-5">
							<p className="meta mb-4 flex items-center gap-2">
								<span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent font-sans text-xs font-semibold text-accent-fg">
									{i + 1}
								</span>
							</p>
							<h3 className="mb-2 text-lg font-medium tracking-tight text-ink">
								{step.title}
							</h3>
							<p className="text-[15px] leading-relaxed text-ink-2">
								{step.description}
							</p>
						</div>
						<div className="mt-auto overflow-hidden border-t border-line bg-white">
							<SafeImage
								src={step.image}
								alt={step.alt}
								loading="lazy"
								decoding="async"
								className="aspect-[4/3] w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
							/>
						</div>
					</Reveal>
				))}
			</ol>
		</Section>
	);
}
