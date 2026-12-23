import Link from "next/link";
import { messages } from "@/i18n/messages";
import { SITE } from "@/lib/config/site";
import { asset } from "@/utils/asset";

export const Brand = () => (
	<Link className="brand" href="/">
		<img src={asset(SITE.logo)} alt="" width={34} height={34} />
		{messages.site.name}
	</Link>
);
