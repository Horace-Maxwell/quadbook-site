import { getFormatter, getTranslations } from "next-intl/server";

interface SpecLineProps {
	version?: string;
	minimumOS?: string;
	releaseDate?: string;
}

export async function SpecLine({
	version,
	minimumOS,
	releaseDate,
}: SpecLineProps) {
	const [t, format] = await Promise.all([
		getTranslations("hero"),
		getFormatter(),
	]);

	const parts = [
		version && t("spec.version", { version }),
		minimumOS && t("spec.os", { os: minimumOS }),
		releaseDate &&
			t("spec.updated", {
				date: format.dateTime(new Date(releaseDate), {
					year: "numeric",
					month: "short",
					day: "numeric",
				}),
			}),
	].filter(Boolean);

	if (!parts.length) return null;
	return <p className="meta">{parts.join(" · ")}</p>;
}
