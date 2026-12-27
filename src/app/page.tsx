import {
	Beside,
	End,
	Features,
	Hero,
	Lab,
	Pocket,
	Privacy,
	Questions,
	Steps,
	Talk,
} from "@/components/home/sections";
import { JsonLd } from "@/components/seo/json-ld";
import { messages } from "@/i18n/messages";
import { getAppInfo } from "@/lib/app";
import { getFaqEntries, getHomeCopy } from "@/lib/content";
import {
	faqPageJsonLd,
	homeMetadata,
	softwareApplicationJsonLd,
	websiteJsonLd,
} from "@/lib/seo";

export const generateMetadata = homeMetadata;

export default async function HomePage() {
	const [app, copy, faq] = await Promise.all([
		getAppInfo(),
		getHomeCopy(),
		getFaqEntries(),
	]);

	return (
		<main id="main">
			<JsonLd data={websiteJsonLd(app)} />
			<JsonLd data={softwareApplicationJsonLd(app)} />
			<JsonLd data={faqPageJsonLd(faq)} />
			<Hero copy={copy.hero} app={app} />
			<Steps copy={copy.steps} card={copy.card} />
			<Lab copy={copy.lab} />
			<Beside copy={copy.beside} />
			<Pocket copy={copy.pocket} />
			<Features copy={copy.features} />
			<Privacy copy={copy.privacy} />
			<Questions title={messages.faq.title} items={faq} />
			<Talk copy={copy.talk} />
			<End copy={copy.end} get={copy.hero.get} />
		</main>
	);
}
