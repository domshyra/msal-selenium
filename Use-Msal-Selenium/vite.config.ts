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
				// outDir: "dist",
				// entryRoot: "src",
				// fileName: "msal-selenium.d.ts",
				include: "src/main.tsx",
				tsconfigPath: "./tsconfig.app.json",
				// insertTypesEntry: true,
				// rollupTypes: true,
			}),
		],
		define: {
			global: "window",
		},
		lib: {
			entry: resolve(__dirname, "src/main.tsx"),
			name: "Msal-Selenium",
			format: ["esm", "cjs", "umd"],
			fileName: "msal-selenium",
		},
		build: {
			sourceMap: true,
			clean: true,
			rollupOptions: {
				external: ["react", "react-dom", "react-redux", "msal", "@azure/msal-browser", "@azure/msal-react", "jwt-decode", "dayjs"],
				output: {
					globals: {
						"@azure/msal-browser": "MsalBrowser",
						"@azure/msal-react": "MsalReact",
						"jwt-decode": "jwtDecode",
						"react-dom": "ReactDOM",
						dayjs: "dayjs",
						msal: "Msal",
						react: "React",
						redux: "Redux",
					},
					entryFileNames: "msal-selenium.js",
					chunkFileNames: "msal-selenium-[name].js",
					assetFileNames: "msal-selenium-[name].[ext]",
				},
			},
		},
	};
});
