import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { messages } from "@/i18n/messages";
import { LEGAL_PATHS, NAV_LINKS } from "@/lib/config/nav";
import { fillPlaceholders } from "@/lib/content";

export async function SiteHeader() {
	const { menu, nav, footer, theme } = await fillPlaceholders(messages.layout);

	return (
		<header className="top">
			<div className="wrap">
				<Brand />
				<nav aria-label={menu}>
					{NAV_LINKS.map(({ id, href }) => (
						<Link key={id} href={href}>
							{nav[id]}
						</Link>
					))}
					<Link href={LEGAL_PATHS.support}>{footer.support}</Link>
				</nav>
				<ThemeToggle label={theme} />
			</div>
		</header>
	);
}
