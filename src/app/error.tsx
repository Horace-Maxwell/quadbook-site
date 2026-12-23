"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { StatusPage } from "@/components/layout/status-page";

export default function ErrorPage({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	const t = useTranslations("layout.error");

	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<StatusPage title={t("title")} body={t("body")}>
			<button type="button" onClick={reset} className="get">
				{t("retry")}
			</button>
		</StatusPage>
	);
}
