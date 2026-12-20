import "server-only";
import { SITE, STORE } from "@/lib/config/site";
import type { AppInfo } from "./app-info";

export type StoreInfo = Partial<Omit<AppInfo, "tagline" | "screenshots">>;

async function lookupAppleApp(appId: number) {
	const res = await fetch(
		`https://itunes.apple.com/lookup?id=${appId}&country=us&entity=software`,
		{ signal: AbortSignal.timeout(10_000) },
	);
	if (!res.ok) throw new Error(`iTunes lookup answered ${res.status}`);
	const json = await res.json();
	return json.results?.[0];
}

// Until the app is live the lookup finds nothing and the site keeps its own config.
// Once it is live, the link, version and the real ratings come from the store.
// The text and the icon always stay the site's own.
export async function fetchStoreInfo(): Promise<StoreInfo> {
	if (!STORE.fetchRealData) return {};

	try {
		const data = await lookupAppleApp(STORE.appStoreAppId);

		if (!data) {
			console.log("Not on the App Store yet:", STORE.appStoreAppId);
			return {};
		}

		return {
			rating: {
				score: Math.round(data.averageUserRating * 10) / 10 || 0,
				count: data.userRatingCount || 0,
			},
			ageRating: data.contentAdvisoryRating || SITE.ageRating,
			version: data.version,
			releaseDate: data.currentVersionReleaseDate,
			storeLinks: { apple: SITE.appStoreUrl, google: "" },
		};
	} catch (error) {
		console.error("Error fetching store data:", error);
		return {};
	}
}
