import { BrowserCacheLocation, Configuration, LogLevel, PublicClientApplication } from "@azure/msal-browser";

const clientId = import.meta.env.VITE_CLIENT_ID;
const clientSecret = import.meta.env.VITE_CLIENT_SECRET;
const tenantId = import.meta.env.VITE_TENANT_ID;
const redirectUri = import.meta.env?.VITE_REDIRECT_URI ?? "https://localhost:3700/";

export { clientId, clientSecret, redirectUri, tenantId };

export const msalConfig: Configuration = {
	auth: {
		clientId: clientId,
		authority: `https://login.microsoftonline.com/${tenantId}`, // This is a URL (e.g. https://login.microsoftonline.com/{your tenant ID})
		redirectUri: redirectUri,
	},
	cache: {
		cacheLocation: BrowserCacheLocation.SessionStorage, // REQUIRED FOR PACKAGE. This configures where your cache will be stored
		storeAuthStateInCookie: false, // Set this to "true" if you are having issues on IE11 or Edge
	},
	system: {
		// logLevel: LogLevel.Trace,
		// loggerCallback: (level: LogLevel, message: string) => {
		// 	switch (level) {
		// 		case LogLevel.Error:
		// 			console.error("MSAL Error: " + message);
		// 			return;
		// 		case LogLevel.Info:
		// 			console.info("MSAL Info: " + message);
		// 			return;
		// 		case LogLevel.Verbose:
		// 			console.debug("MSAL Verbose: " + message);
		// 			return;
		// 		case LogLevel.Warning:
		// 			console.warn("MSAL Warning: " + message);
		// 			return;
		// 		default:
		// 			console.log("MSAL LOG: " + message);
		// 			return;
		// 	}
		// },
		// piiLoggingEnabled: false,
		allowPlatformBroker: false,
	},
};

export const msalInstance = new PublicClientApplication(msalConfig);

export const defaultScope = `${clientId}/MsalSelenium.Authenticated`;

export const scopes = [defaultScope];
