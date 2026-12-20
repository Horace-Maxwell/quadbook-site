import { getTranslations } from "next-intl/server";
import { FiArrowUpRight } from "react-icons/fi";

interface StoreButtonsProps {
	storeLinks: { apple: string; google: string };
	compact?: boolean;
}

// Plain text buttons: Apple's marketing rules allow only its official badge with the Apple logo, never a homemade one.
const STORES = [
	{ key: "appStore", link: "apple", primary: true },
	{ key: "googlePlay", link: "google", primary: false },
] as const;

export async function StoreButtons({
	storeLinks,
	compact = false,
}: StoreButtonsProps) {
	const t = await getTranslations("common.stores");
	const stores = STORES.filter(({ link }) => storeLinks[link]);
	if (!stores.length) return null;

	const size = compact ? "h-10 px-3.5" : "h-12 px-5";
	const label = compact ? "text-xs" : "text-sm";

	return (
		<div className="flex flex-col gap-3 xs:flex-row">
			{stores.map(({ key, link, primary }) => (
				<a
					key={key}
					href={storeLinks[link]}
					target="_blank"
					rel="noopener noreferrer"
					className={`flex items-center gap-3 ${size} ${primary ? "btn-accent" : "control"}`}
				>
					<span className="text-left">
						<span
							className={`block text-[11px] leading-tight ${primary ? "opacity-70" : "text-ink-3"}`}
						>
							{t(`${key}.eyebrow`)}
						</span>
						<span className={`block font-medium leading-tight ${label}`}>
							{t(`${key}.name`)}
						</span>
					</span>
					<FiArrowUpRight aria-hidden className="h-4 w-4 shrink-0 opacity-70" />
				</a>
			))}
		</div>
	);
}
