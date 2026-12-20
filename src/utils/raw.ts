// next-intl only types leaf keys; a nested object read as data goes through here.
export const raw = (t: { raw: (key: never) => unknown }, key: string) =>
	t.raw(key as never);
