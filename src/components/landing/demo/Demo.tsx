import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { raw } from "@/utils/raw";
import { type QuestionCopy, QuestionDemo } from "./QuestionDemo";
import { type SpringCopy, SpringDemo } from "./SpringDemo";

export async function Demo() {
	const t = await getTranslations("demo");

	return (
		<Section id="try" title={t("title")} lead={t("lead")} stacked>
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
				<Reveal>
					<QuestionDemo copy={raw(t, "question") as QuestionCopy} />
				</Reveal>
				<Reveal index={1}>
					<SpringDemo copy={raw(t, "spring") as SpringCopy} />
				</Reveal>
			</div>
		</Section>
	);
}
