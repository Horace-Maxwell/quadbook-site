// A static build has no request to read the origin from: it comes from SITE_URL.
function resolveSiteUrl() {
	const url = process.env.SITE_URL || "https://quadbook.app";
	return url.replace(/\/+$/, "");
}

/**
 * Is the Mac app on the App Store? While it is false the site says "coming soon to Mac" and claims nothing more.
 * Turn it to true on the day the Mac app goes on sale: every { mac, soon } text in messages/ follows.
 */
const MAC_ON_SALE = false;

// Facts about the app. Everything people read lives in `messages/<locale>/`.
export const SITE = {
	url: resolveSiteUrl(),
	supportEmail: "support@quadbook.app",
	publisher: "Horace Dong",
	logo: "/icon-256.png",
	// schema.org applicationCategory, and the manifest's own list of categories.
	category: "EducationalApplication",
	manifestCategories: ["education", "productivity"],
	macOnSale: MAC_ON_SALE as boolean,
	operatingSystem: `iOS 18, iPadOS 18${MAC_ON_SALE ? ", macOS 26" : ""}`,
	appStoreUrl: "https://apps.apple.com/app/id6848420933",
	currency: "USD",
	// A count of 0 hides the rating everywhere, structured data included. Never fill this by hand.
	rating: { score: 0, count: 0 },
	ageRating: "4+",
	version: "1.0.1",
	minimumOS: "18",
	minimumMac: "26",
	releaseDate: "",
	// For search engines. The pictures on the page are in the home components.
	screenshots: [
		"/assets/phone/04-question.jpg",
		"/assets/phone/01-solution.jpg",
		"/assets/phone/05-result.jpg",
		"/assets/phone/03-tangent.jpg",
		"/assets/phone/02-reading.jpg",
		"/assets/phone/06-story.jpg",
	],
};

export const STORE = {
	/** Looks the app up at build time; the deploy workflow rebuilds every 3 hours, so the version and the ratings stay current. */
	fetchRealData: true,
	/** Numeric App Store ID, without the "id" prefix. */
	appStoreAppId: 6848420933,
} as const;
