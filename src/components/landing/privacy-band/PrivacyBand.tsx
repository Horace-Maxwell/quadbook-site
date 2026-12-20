import Link from "next/link";
import { getTranslations } from "next-intl/server";
import {
	FiArrowRight,
	FiCpu,
	FiEyeOff,
	FiFolder,
	FiUserX,
} from "react-icons/fi";
import { Reveal } from "@/components/ui/reveal";
import { LEGAL_PATHS } from "@/lib/config/nav";

const ICONS = [FiUserX, FiEyeOff, FiFolder, FiCpu];

export async function PrivacyBand() {
	const t = await getTranslations("privacyBand");
	const items = t.raw("items") as { title: string; description: string }[];

	return (
		<section
			id="privacy"
			aria-labelledby="privacy-title"
			className="scroll-mt-16 my-16 overflow-hidden rounded-[1.75rem] bg-[var(--band)] px-6 py-14 text-[var(--band-ink)] md:my-24 md:px-12 md:py-20"
		>
			<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
				<div>
					<h2
						id="privacy-title"
						className="mb-5 text-balance text-4xl font-semibold tracking-[-0.03em] md:text-5xl"
					>
						{t("title")}
					</h2>
					<p className="mb-8 max-w-md text-pretty text-lg leading-relaxed text-[var(--band-ink-2)]">
						{t("lead")}
					</p>
					<Link
						href={LEGAL_PATHS.privacy}
						className="inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm font-medium"
					>
						{t("link")}
						<FiArrowRight aria-hidden className="h-4 w-4" />
					</Link>
				</div>
				<ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
					{items.map((item, i) => {
						const Icon = ICONS[i % ICONS.length];
						return (
							<Reveal as="li" key={item.title} index={i}>
								<Icon
									aria-hidden
									className="mb-4 h-6 w-6 text-[#8fb0ff]"
									strokeWidth={1.5}
								/>
								<h3 className="mb-1.5 text-lg font-medium">{item.title}</h3>
								<p className="text-[15px] leading-relaxed text-[var(--band-ink-2)]">
									{item.description}
								</p>
							</Reveal>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
