import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/lib/seo";

export const generateMetadata = () => legalMetadata("support");

export default function SupportPage() {
	return <LegalPage slug="support" />;
}
