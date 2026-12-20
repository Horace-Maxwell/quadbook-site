// A static build has no request to read the origin from: it comes from SITE_URL.
function resolveSiteUrl() {
	const url =
		process.env.SITE_URL || "https://horace-maxwell.github.io/quadbook-site";
	return url.replace(/\/+$/, "");
}

export interface SocialLink {
	url: string;
	icon: string;
	label: string;
}

// Facts about the app. Everything people read lives in `messages/<locale>/`.
export const SITE = {
	url: resolveSiteUrl(),
	supportEmail: "maxwelldhx@gmail.com",
	publisher: "Horace Dong",
	logo: "/icon-256.png",
	// schema.org applicationCategory, and the manifest's own list of categories.
	category: "EducationalApplication",
	manifestCategories: ["education", "productivity"],
	operatingSystem: "iOS 18, iPadOS 18, macOS 26",
	// An empty link hides its store button. The App Store link is filled in from the store once the app is live.
	storeLinks: { apple: "", google: "" },
	appStoreUrl: "https://apps.apple.com/app/id6848420933",
	currency: "USD",
	// A count of 0 hides the rating everywhere, structured data included. Never fill this by hand.
	rating: { score: 0, count: 0 },
	ageRating: "4+",
	version: "1.0",
	minimumOS: "18",
	minimumMac: "26",
	minimumAndroid: "",
	releaseDate: "",
	social: [] satisfies SocialLink[],
	// The first one is the hero, the rest fill the gallery. iPhone, 9:19.5 portrait.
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
	/** Looks the app up at build time; the deploy workflow rebuilds every 3 hours, so the link appears soon after release. */
	fetchRealData: true,
	/** Numeric App Store ID, without the "id" prefix. */
	appStoreAppId: 6848420933,
} as const;
