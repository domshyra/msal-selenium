import { dirname, resolve } from "path";

import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const __dirname = dirname(fileURLToPath(import.meta.url));

/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(() => {
	return {
		plugins: [
			react(),
			tsconfigPaths(),
			dts({
				outDir: "dist",
				entryRoot: "src",
				// fileName: "msal-selenium.d.ts",
				include: ["src/**/*.ts", "src/**/*.tsx"],
				tsconfigPath: "./tsconfig.app.json",
				insertTypesEntry: true,
				rollupTypes: true,
			}),
		],
		define: {
			global: "window",
		},
		build: {
			lib: {
				entry: resolve(__dirname, "src/msal-selenium.tsx"),
				name: "Msal-Selenium",
				format: ["esm", "cjs", "umd"],
				// fileName: "msal-selenium",
				fileName: (format: string) => `msal-selenium.${format}.js`,
			},
			sourceMap: true,
			clean: true,
			rollupOptions: {
				input: {
					main: resolve(__dirname, "src/msal-selenium.tsx"), // Only include the library entry point
				},
				external: ["react", "react-dom", "@azure/msal-browser", "@azure/msal-react"],
				output: {
					globals: {
						react: "React",
						"react-dom": "ReactDOM",
						"@azure/msal-browser": "MsalBrowser",
						"@azure/msal-react": "MsalReact",
					},
					entryFileNames: "msal-selenium.js",
					chunkFileNames: "msal-selenium-[name].js",
					assetFileNames: "msal-selenium-[name].[ext]",
				},
			},
		},
	};
});
