import "server-only";
import { cache } from "react";
import { messages } from "@/i18n/messages";
import { SITE } from "@/lib/config/site";
import { pick } from "@/lib/content/store-state";
import { fetchStoreInfo } from "./store";

export interface AppInfo {
	name: string;
	tagline: string;
	description: string;
	logo: string;
	rating: { score: number; count: number };
	ageRating: string;
	version?: string;
	minimumOS?: string;
	releaseDate?: string;
	screenshots: string[];
}

// Store data, when enabled, overrides the site config and the messages.
export const getAppInfo = cache(async (): Promise<AppInfo> => {
	const store = await fetchStoreInfo();
	const { site } = messages;

	return {
		name: store.name ?? site.name,
		tagline: site.tagline,
		description: store.description ?? pick(site.description),
		logo: store.logo ?? SITE.logo,
		rating: store.rating ?? SITE.rating,
		ageRating: store.ageRating ?? SITE.ageRating,
		version: store.version ?? SITE.version,
		minimumOS: store.minimumOS ?? SITE.minimumOS,
		releaseDate: store.releaseDate ?? SITE.releaseDate,
		screenshots: SITE.screenshots,
	};
});
