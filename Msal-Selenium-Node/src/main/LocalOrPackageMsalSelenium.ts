import { AccountInfo, IPublicClientApplication, InteractionStatus } from "@azure/msal-browser";
import { dirname, resolve } from "path";

import { fileURLToPath } from "url";

let useMsalSeleniumAuthentication: any;
let useMsalSelenium: any;

if (import.meta.env.VITE_USE_LOCAL_PACKAGE === "false") {
	// const __dirname = dirname(fileURLToPath(import.meta.url));
	// const msalSeleniumPath = resolve(__dirname, "dist/msal-selenium.js");
	import("msal-selenium", { assert: { type: "javascript" } })
		.then((module) => {
			useMsalSeleniumAuthentication = module.useMsalSeleniumAuthentication;
			useMsalSelenium = module.useMsalSelenium;
		})
		.catch((error) => {
			console.error("Error loading node module msal-selenium from dist:", error);
		});
} else {
	import("@hooks/useMsalSeleniumAuthentication").then((module) => {
		useMsalSeleniumAuthentication = module.default;
	});
	import("@hooks/useMsalSelenium").then((module) => {
		useMsalSelenium = module.default;
	});
}

// let useMsalSeleniumAuthentication: (
// 	isOnline?: boolean,
// 	showLogs?: boolean,
// 	skipSelenium?: boolean,
// 	skipRefresh?: boolean
// ) => {
// 	accounts: AccountInfo[];
// 	isMsalAuthenticated: boolean;
// 	inProgress: InteractionStatus;
// 	instance: IPublicClientApplication;
// };
// let useMsalSelenium: (
// 	skip?: boolean,
// 	showLogs?: boolean
// ) => {
// 	expiresOn: string | null;
// };

export { useMsalSeleniumAuthentication, useMsalSelenium };
