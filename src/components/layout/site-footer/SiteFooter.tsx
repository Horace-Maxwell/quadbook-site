import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { messages } from "@/i18n/messages";
import { LEGAL_LINKS } from "@/lib/config/nav";
import { SITE } from "@/lib/config/site";

export function SiteFooter() {
	const { nav, footer } = messages.layout;
	const by = (text: string) => text.replace("{publisher}", SITE.publisher);

	return (
		<footer className="site-foot">
			<div className="wrap">
				<div className="foot">
					<div>
						<Brand />
						<p className="thanks">{footer.thanks}</p>
					</div>
					<nav aria-label={footer.product}>
						<h2>{footer.product}</h2>
						<ul>
							<li>
								<Link href="/#how">{nav.how}</Link>
							</li>
							<li>
								<Link href="/#features">{nav.features}</Link>
							</li>
							<li>
								<a href={SITE.appStoreUrl}>{footer.store}</a>
							</li>
						</ul>
					</nav>
					<nav aria-label={footer.help}>
						<h2>{footer.help}</h2>
						<ul>
							{LEGAL_LINKS.map(({ id, href }) => (
								<li key={id}>
									<Link href={href}>{footer[id]}</Link>
								</li>
							))}
							<li>
								<Link href="/#feedback">{footer.feedback}</Link>
							</li>
							<li>
								<a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
							</li>
						</ul>
					</nav>
				</div>
				<div className="fine">
					<p>{footer.credits}</p>
					<p>{footer.trademarks}</p>
					<p>
						{by(footer.rights).replace("{year}", "2026")} {by(footer.madeBy)}
					</p>
				</div>
			</div>
		</footer>
	);
}
