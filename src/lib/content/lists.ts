import { getTranslations } from "next-intl/server";
import { fillPlaceholders } from "./placeholders";

export interface Feature {
	title: string;
	description: string;
	icon: string;
}

export interface DeviceShot {
	src: string;
	caption: string;
	wide?: boolean;
}

export interface FaqEntry {
	question: string;
	answer: string;
}

// Lists are read raw: a message with several fields is data, not a sentence to format.
async function getMessageList<T>(namespace: "features" | "faq" | "devices") {
	const items = (await getTranslations(namespace)).raw("items");
	if (!Array.isArray(items)) {
		throw new TypeError(`messages "${namespace}.items" must be an array`);
	}
	return fillPlaceholders(items as T[]);
}

export const getFeatures = () => getMessageList<Feature>("features");
export const getFaqEntries = () => getMessageList<FaqEntry>("faq");
export const getDeviceShots = () => getMessageList<DeviceShot>("devices");
