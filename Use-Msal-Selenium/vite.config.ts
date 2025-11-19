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
		plugins: [react(), tsconfigPaths(), dts({ include: "src/main.tsx", tsconfigPath: "./tsconfig.app.json" })],
		define: {
			global: "window",
		},
		lib: {
			entry: resolve(__dirname, "src/main.tsx"),
			name: "Msal-Selenium",
			format: ["es"],
			fileName: "msal-selenium",
		},
		build: {
			rollupOptions: {
				// external: ["react", "react-dom", "react-redux", "msal", "@azure/msal-browser", "@azure/msal-react", "jwt-decode", "dayjs"],
				output: {
					// globals: {
					// 	"@azure/msal-browser": "MsalBrowser",
					// 	"@azure/msal-react": "MsalReact",
					// 	"jwt-decode": "jwtDecode",
					// 	"react-dom": "ReactDOM",
					// 	dayjs: "dayjs",
					// 	msal: "Msal",
					// 	react: "React",
					// 	redux: "Redux",
					// },
					entryFileNames: "index.js",
					chunkFileNames: "index-[name].js",
					assetFileNames: "index-[name].[ext]",
				},
			},
		},
	};
});
