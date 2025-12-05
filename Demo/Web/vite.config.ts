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
	resolve: {
		alias: {
			// allow using the local version of msal-selenium when developing,
			// the node module will be reading for the types, but this is for running the dev server
			//! THIS IS NEEDED FOR LOCAL DEV TO WORK
			"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
		},
	},
};

/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
	if (command === "serve") {
		// dev specific config
		return {
			...defaultConfigStuff,
			server: {
				port: 3700,
				https: {
					key: fs.readFileSync(".cert/key.pem"),
					cert: fs.readFileSync(".cert/cert.pem"),
				},
			},
			// resolve: {
			// 	alias: {
			// 		// allow using the local version of msal-selenium when developing,
			// 		// the node module will be reading for the types, but this is for running the dev server
			// 		//! THIS IS NEEDED FOR LOCAL DEV TO WORK
			// 		"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
			// 	},
			// },
		};
	}
	// command === 'build'
	return {
		...defaultConfigStuff,
		build: {
			rollupOptions: {
				// external: ["msal-selenium"],
				// optimizeDeps: {
				// 	include: ["msal-selenium"],
				// },
				// resolve: {
				// 	alias: {
				// 		// use the dist msal-selenium.js file for the package when building
				// 		"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
				// 	},
				// 	preserveLinks: true,
				// },
			},
		},
		//THIS SEEMS TO HAVE NO EFFECT
		// resolve: {
		// 	alias: {
		// 		// use the dist msal-selenium.js file for the package when building
		// 		// "msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/src/*"),
		// 		"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
		// 		// "msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/src/*"),
		// 	},
		// 	preserveSymlinks: true,
		// },
	};
});
