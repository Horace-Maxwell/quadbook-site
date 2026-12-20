import { getTranslations } from "next-intl/server";
import { SafeImage } from "@/components/ui/safe-image";
import { StoreButtons } from "@/components/ui/store-buttons";
import type { AppInfo } from "@/lib/app";

export async function FinalCta({ app }: { app: AppInfo }) {
	const [t, hero] = await Promise.all([
		getTranslations("cta"),
		getTranslations("hero"),
	]);

	return (
		<section
			aria-labelledby="cta-title"
			className="flex flex-col items-center border-t border-line py-20 text-center md:py-28"
		>
			<SafeImage
				src="/icon-512.png"
				alt=""
				width={112}
				height={112}
				loading="lazy"
				className="mb-8 h-24 w-24 rounded-[1.6rem] shadow-float md:h-28 md:w-28"
			/>
			<h2
				id="cta-title"
				className="mb-4 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.035em] text-ink md:text-6xl"
			>
				{t("title")}
			</h2>
			<p className="mb-9 max-w-xl text-pretty text-lg text-ink-2">
				{t("lead")}
			</p>
			{app.storeLinks.apple ? (
				<StoreButtons storeLinks={app.storeLinks} />
			) : (
				<p className="inline-flex h-12 items-center gap-2 rounded-control bg-ink px-5 text-sm font-medium text-bg">
					<span
						aria-hidden
						className="h-2 w-2 animate-pulse rounded-full bg-accent"
					/>
					{hero("soon")}
				</p>
			)}
		</section>
	);
}
