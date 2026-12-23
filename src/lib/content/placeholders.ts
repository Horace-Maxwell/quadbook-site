import "server-only";
import { getAppInfo } from "@/lib/app";
import { SITE } from "@/lib/config/site";
import { resolve } from "./store-state";

// Copy and legal text name the app, the contact and the OS versions with {tokens}, so each lives in one place.
export async function fillPlaceholders<T>(value: T) {
	const app = await getAppInfo();
	return resolve(value, {
		name: app.name,
		email: SITE.supportEmail,
		ios: SITE.minimumOS,
		macos: SITE.minimumMac,
	});
}
