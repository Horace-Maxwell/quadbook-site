import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Served at quadbook.app with no base path; NEXT_PUBLIC_BASE_PATH only for a build served under a sub-path.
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
