import { FinalCta } from "@/components/landing/cta";
import { Demo } from "@/components/landing/demo";
import { Devices } from "@/components/landing/devices";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { PrivacyBand } from "@/components/landing/privacy-band";
import { Screenshots } from "@/components/landing/screenshots";
import { Steps } from "@/components/landing/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { getAppInfo } from "@/lib/app";
import { getFaqEntries } from "@/lib/content";
import {
	faqPageJsonLd,
	homeMetadata,
	softwareApplicationJsonLd,
	websiteJsonLd,
} from "@/lib/seo";

export const generateMetadata = homeMetadata;

export default async function HomePage() {
	const [app, faq] = await Promise.all([getAppInfo(), getFaqEntries()]);
	const [heroScreenshot, ...gallery] = app.screenshots;

	return (
		<main id="main" className="px-5 md:px-8">
			<JsonLd data={websiteJsonLd(app)} />
			<JsonLd data={softwareApplicationJsonLd(app)} />
			<JsonLd data={faqPageJsonLd(faq)} />
			<Hero app={app} screenshot={heroScreenshot} />
			<Steps />
			<Demo />
			<Features />
			{gallery.length > 0 && <Screenshots images={gallery} />}
			<Devices />
			<PrivacyBand />
			<Faq />
			<FinalCta app={app} />
		</main>
	);
}
