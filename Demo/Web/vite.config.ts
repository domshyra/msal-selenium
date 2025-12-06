import { defineConfig } from "vite";
import fs from "fs";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import tsconfigPaths from "vite-tsconfig-paths";

/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(() => {
	return {
		plugins: [react(), tsconfigPaths()],
		define: {
			global: "window",
		},
		optimizeDeps: {
			include: ["msal-selenium"],
		},
		build: {
			//! getting Cannot find module 'msal-selenium' or its corresponding type declarations.
			// commonjsOptions: { exclude: ["msal-selenium"], include: [] }, //nada
			// commonjsOptions: { include: [/msal-selenium/, /node_modules/] }, //nada
			commonjsOptions: { include: ["msal-selenium", "node_modules"] },
			rollupOptions: {
				// external: ["msal-selenium"], // doesn't help
				// include: ["msal-selenium"], // doesn't compile
			},
		},
		resolve: {
			alias: {
				//* allow using the local version of msal-selenium when developing,
				//* node link wasn't working so this lets vite know where to find it
				"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"),
			},
		},
		// alias: {
		// 	"msal-selenium": resolve(__dirname, "../../Use-Msal-Selenium/dist/msal-selenium.js"), //nah
		// },
		server: {
			port: 3700,
			https: {
				key: fs.readFileSync(".cert/key.pem"),
				cert: fs.readFileSync(".cert/cert.pem"),
			},
		},
	};
});
