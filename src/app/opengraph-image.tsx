import { messages } from "@/i18n/messages";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/brand/og-image";

const { site, home } = messages;

export const alt = `${site.name}: ${site.tagline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default function OpenGraphImage() {
	return renderOgImage({
		name: site.name,
		title: home.hero.title,
		mark: home.hero.mark,
		picture: "public/assets/home/night.webp",
	});
}
