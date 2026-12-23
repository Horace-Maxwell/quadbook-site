import { messages } from "@/i18n/messages";
import type { LegalSlug } from "@/lib/config/nav";
import { renderOgImage } from "./og-image";

export const renderLegalOgImage = (slug: LegalSlug) =>
	renderOgImage({
		name: messages.site.name,
		title: messages.legal[slug].title,
	});
