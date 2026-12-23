import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { StatusPage } from "@/components/layout/status-page";
import { notFoundMetadata } from "@/lib/seo";

export const generateMetadata = notFoundMetadata;

export default async function NotFound() {
	const t = await getTranslations("layout.notFound");

	return (
		<StatusPage code={t("code")} title={t("title")} body={t("body")}>
			<Link href="/" className="get">
				{t("back")}
			</Link>
		</StatusPage>
	);
}
