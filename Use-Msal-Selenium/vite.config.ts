import { dirname, resolve } from "path";

import { defineConfig } from "vite";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const __dirname = dirname(fileURLToPath(import.meta.url));

/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(() => {
	return {
		plugins: [react(), tsconfigPaths()],
		define: {
			global: "window",
		},
		lib: {
			// entry: {
			// 	hooks: resolve(__dirname, "src/hooks/*.tsx"),
			// 	redux: resolve(__dirname, "src/redux/*.ts"),
			// 	tools: resolve(__dirname, "src/tools/*.ts"),
			// },
			entry: resolve(__dirname, "src/main.tsx"),
			name: "Msal-Selenium",
			fileName: "msal-selenium",
		},
		build: {
			rollupOptions: {
				// TODO! exclude external dependencies from the bundle
				external: ["react", "redux", "msal"],
				output: {
					globals: {
						react: "React",
						redux: "Redux",
						msal: "Msal",
					},
				},
			},
		},
	};
});
