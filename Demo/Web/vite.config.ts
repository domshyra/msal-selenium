import { defineConfig } from "vite";
import fs from "fs";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import sassDts from "vite-plugin-sass-dts";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

const defaultConfigStuff = {
	plugins: [react(), svgr(), sassDts(), tsconfigPaths()],
	define: {
		global: "window",
	},
	optimizeDeps: {
		include: ["msal-selenium"],
	},
	build: {
		commonjsOptions: { exclude: ["msal-selenium"], include: [] },
	},
};

/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
	if (command === "serve") {
		return {
			...defaultConfigStuff,
			server: {
				port: 3700,
				https: {
					key: fs.readFileSync(".cert/key.pem"),
					cert: fs.readFileSync(".cert/cert.pem"),
				},
			},
			resolve: {
				alias: {
					// allow using the local version of msal-selenium when developing,
					// the node module will be reading for the types, but this is for running the dev server
					"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
				},
			},
			// dev specific config
		};
	}
	// command === 'build'
	return {
		...defaultConfigStuff,
		build: {
			rollupOptions: {},
		},
	};
});
