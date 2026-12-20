import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SafeImage } from "@/components/ui/safe-image";
import { getAppInfo } from "@/lib/app";
import { NAV_LINKS } from "@/lib/config/nav";

export async function SiteHeader() {
	const [app, t] = await Promise.all([getAppInfo(), getTranslations("layout")]);

	return (
		<header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
			<div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:px-8">
				<Link href="/" className="flex shrink-0 items-center gap-2.5">
					<SafeImage
						src={app.logo}
						alt=""
						width={32}
						height={32}
						className="h-8 w-8 rounded-[0.55rem] border border-line object-cover"
					/>
					<span className="text-[15px] font-semibold tracking-tight text-ink">
						{app.name}
					</span>
				</Link>
				<nav aria-label={t("menu")} className="ml-auto hidden lg:block">
					<ul className="flex items-center gap-1">
						{NAV_LINKS.map(({ id, href }) => (
							<li key={id}>
								<Link
									href={href}
									className="rounded-full px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-sunken hover:text-ink"
								>
									{t(`nav.${id}`)}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<div className="ml-auto flex items-center gap-2 lg:ml-0">
					<Link
						href="/#try"
						className="btn-accent inline-flex h-10 items-center px-4 text-sm font-medium lg:hidden"
					>
						{t("nav.try")}
					</Link>
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
