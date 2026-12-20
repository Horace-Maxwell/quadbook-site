import common from "../../messages/en/common.json";
import devices from "../../messages/en/devices.json";
import faq from "../../messages/en/faq.json";
import features from "../../messages/en/features.json";
import hero from "../../messages/en/hero.json";
import layout from "../../messages/en/layout.json";
import legal from "../../messages/en/legal.json";
import screenshots from "../../messages/en/screenshots.json";
import seo from "../../messages/en/seo.json";
import site from "../../messages/en/site.json";

// One file per namespace; a new language mirrors the folder and swaps the imports above.
export const messages = {
	common,
	devices,
	faq,
	features,
	hero,
	layout,
	legal,
	screenshots,
	seo,
	site,
};

export type Messages = typeof messages;
