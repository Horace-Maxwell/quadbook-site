import faq from "../../messages/en/faq.json";
import home from "../../messages/en/home.json";
import layout from "../../messages/en/layout.json";
import legal from "../../messages/en/legal.json";
import seo from "../../messages/en/seo.json";
import site from "../../messages/en/site.json";

// One file per namespace; a new language mirrors the folder and swaps the imports above.
export const messages = { faq, home, layout, legal, seo, site };

export type Messages = typeof messages;
