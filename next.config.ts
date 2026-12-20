import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// GitHub Pages serves the site under /quadbook-site until a custom domain is set: then build with BASE_PATH="".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
	output: "export",
	basePath,
	images: { unoptimized: true },
	trailingSlash: true,
	// Next writes an AGENTS.md into the repo on every dev start otherwise.
	agentRules: false,
	experimental: { agentUpgrade: false },
	compiler: {
		removeConsole: { exclude: ["error"] },
	},
};

export default createNextIntlPlugin("./src/i18n/request.ts")(config);
