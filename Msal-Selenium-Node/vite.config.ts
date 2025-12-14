import { BuildEnvironmentOptions, PluginOption, ServerOptions, defineConfig } from "vite";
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
		// {
		// 	main: resolve(__dirname, "src/msal-selenium.tsx"),
		// 	MsalSeleniumProvider: resolve(__dirname, "src/MsalSeleniumProvider.tsx"),
		// 	MsalSeleniumAuthenticationTemplate: resolve(__dirname, "src/MsalSeleniumAuthenticationTemplate.tsx"),
		// },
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
	rollupOptions: {},
};
/// <reference types="vitest/config" />
// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => {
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
	const server: ServerOptions | undefined =
		command === "serve"
			? {
					port: 3700,
					https: {
						key: fs.readFileSync(".cert/key.pem"),
						cert: fs.readFileSync(".cert/cert.pem"),
					},
				}
			: undefined;
	const alias = mode === "web-npm" ? { "msal-selenium": resolve(__dirname, "dist/msal-selenium.js") } : undefined;
	return {
		plugins,
		define: {
			global: "window",
		},
		build: mode === "lib" ? libBuild : webBuild,
		publicDir: mode === "lib" ? false : "public",
		server,
		//this doesn't seem to slim it down at all, need to look into why
		//? https://rollupjs.org/configuration-options/#output-manualchunks
		// manualChunks(id: string | string[]) {
		// 	if (id.includes("@mui/material") || id.includes("@mui/icons-material") || id.includes("@mui/lab")) {
		// 		return "mui";
		// 	}
		// 	if (id.includes("react")) {
		// 		return "react";
		// 	}
		// 	return null;
		// },
		resolve: { alias },
	};
});
