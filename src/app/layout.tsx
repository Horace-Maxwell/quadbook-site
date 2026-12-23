import type { Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { hanken, newsreader } from "@/fonts";
import { messages } from "@/i18n/messages";
import { COLORS } from "@/lib/brand/colors";
import { rootMetadata } from "@/lib/seo";
import { THEME_SCRIPT } from "@/utils/theme";
import "./globals.css";
import "./night-desk.css";

export const generateMetadata = rootMetadata;

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	colorScheme: "dark light",
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: COLORS.bg },
		{ media: "(prefers-color-scheme: dark)", color: COLORS.night },
	],
};

// Only what client components read; the rest of the messages stays on the server.
const clientMessages = {
	layout: messages.layout,
	legal: messages.legal,
};

// Without scripts the controls that would do nothing are left out, and the card shows its answer.
const NO_SCRIPT_CSS = ".theme,.ctl,.answer,#lamp,.knob{display:none}";

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const locale = await getLocale();

	return (
		<html
			lang={locale}
			className={`${newsreader.variable} ${hanken.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
				<noscript>
					<style>{NO_SCRIPT_CSS}</style>
				</noscript>
			</head>
			<body>
				<NextIntlClientProvider locale={locale} messages={clientMessages}>
					<SkipLink />
					<SiteHeader />
					{children}
					<SiteFooter />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
