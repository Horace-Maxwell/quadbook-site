import { SITE } from "@/lib/config/site";

/** A text that reads differently until the Mac app is on sale. */
interface ByStore {
	mac: unknown;
	soon: unknown;
}

export type Resolved<T> = T extends { mac: infer Text; soon: unknown }
	? Text
	: T extends (infer Item)[]
		? Resolved<Item>[]
		: T extends object
			? { [Key in keyof T]: Resolved<T[Key]> }
			: T;

const isByStore = (node: object): node is ByStore =>
	"mac" in node && "soon" in node;

export const pick = <T>(texts: { mac: T; soon: T }) =>
	SITE.macOnSale ? texts.mac : texts.soon;

/** Takes the text that is true today out of every { mac, soon } pair, and fills in the {tokens}. */
export function resolve<T>(value: T, tokens: Record<string, string>) {
	const walk = (node: unknown): unknown => {
		if (typeof node === "string") {
			return node.replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);
		}
		if (Array.isArray(node)) return node.map(walk);
		if (node && typeof node === "object") {
			if (isByStore(node)) return walk(pick(node));
			return Object.fromEntries(
				Object.entries(node).map(([key, item]) => [key, walk(item)]),
			);
		}
		return node;
	};
	return walk(value) as Resolved<T>;
}
