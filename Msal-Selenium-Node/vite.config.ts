import { BuildEnvironmentOptions, PluginOption, defineConfig } from "vite";
import { dirname, resolve } from "path";

import dts from "vite-plugin-dts";
import { fileURLToPath } from "url";
import fs from "fs";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const __dirname = dirname(fileURLToPath(import.meta.url));

const libBuild: BuildEnvironmentOptions = {
	lib: {
		entry: resolve(__dirname, "src/msal-selenium.tsx"),
		name: "Msal-Selenium",
		// format: ["esm", "cjs", "umd"],
		fileName: (format: string) => `msal-selenium.${format}.js`,
	},
	// sourceMap: true,
	// clean: true,
	rollupOptions: {
		input: resolve(__dirname, "src/msal-selenium.tsx"),
		external: ["react", "react-dom", "@azure/msal-browser", "@azure/msal-react", "./public"],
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
};

const webBuild: BuildEnvironmentOptions = {
	outDir: "dist-web",
};
/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
	const plugins: PluginOption[] = [react(), tsconfigPaths()];
	if (mode === "lib") {
		plugins.push(
			dts({
				outDir: "dist",
				entryRoot: "src",
				include: ["src/**/*.ts", "src/**/*.tsx"],
				tsconfigPath: "./tsconfig.app.json",
				insertTypesEntry: true,
				rollupTypes: true,
			})
		);
	}
	return {
		plugins,
		define: {
			global: "window",
		},
		build: mode === "lib" ? libBuild : webBuild,
		publicDir: mode === "lib" ? false : "public",
		server: {
			port: 3700,
			https: {
				key: fs.readFileSync(".cert/key.pem"),
				cert: fs.readFileSync(".cert/cert.pem"),
			},
		},
	};
});
