import { AccountInfo, InteractionRequiredAuthError } from "@azure/msal-browser";
import { useCallback, useEffect } from "react";

import { getExpirationTimes } from "@tools/datetime";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAuthorizeForContext } from "./useAuthorizeForContext";
import { useCheckForSeleniumTokensInSessionStorage } from "./useCheckForSeleniumTokensInSessionStore";
import useInitializeMsal from "./useInitializeMsal";
import { useIsAuthenticated } from "@azure/msal-react";
import { useMsalSelenium } from "./useMsalSelenium";
import useMsalSeleniumConfiguration from "./useMsalSeleniumConfiguration";
import useSelectorAuthentication from "./useSelectorAuthentication";
import { useState } from "react";

//TODO! add some way to track events or log if a user wants
//TODO! use mutiple accounts, but not for selneium testing
/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param account - The account information for the user. accounts[0] from useMsal().
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 * @returns An object indicating if the user is MSAL authenticated.
 */
export default function useMsalSeleniumAuthentication(
	account: AccountInfo,
	isOnline = true,
	showLogs: boolean = false,
	skipSelenium?: boolean,
	skipRefresh?: boolean
) {
	const { instance } = useMsalSeleniumConfiguration();
	const authorization = useSelectorAuthentication();
	const initialized = useInitializeMsal();
	const [expiresOn, setExpiresOn] = useState<null | string>(null);
	const authorize = useAuthorizeForContext();
	const accessTokenConfig = useAccessTokenConfig();
	const selenium = useMsalSelenium(skipSelenium, showLogs);
	const { seleniumAccount, seleniumSessionStorage, accountToUse } = useCheckForSeleniumTokensInSessionStorage();
	const isMsalAuthenticated = useIsAuthenticated(accountToUse);

	useEffect(() => {
		if (initialized && selenium.expiresOn) {
			setExpiresOn(selenium.expiresOn);
		}
	}, [initialized, selenium.expiresOn]);

	/**
	 * Acquire a token for the user
	 */
	const acquireToken = useCallback(async () => {
		if (!isOnline || !account) {
			return;
		}
		try {
			//MSAL uses a cache to store tokens based on specific parameters including scopes, resource and authority, and will retrieve the token from the cache when needed.
			//It also can perform silent renewal of those tokens when they have expired. MSAL exposes this functionality through the acquireTokenSilent method.
			const tokenResponse = await instance.acquireTokenSilent(accessTokenConfig(account));
			//This will only be set if the token is not in the cache
			authorize(tokenResponse);
			console.log("Bearer", tokenResponse.accessToken);
			if (!tokenResponse.fromCache) {
				setExpiresOn(JSON.stringify(tokenResponse.expiresOn));
				// appInsights.trackEvent({
				// 	name: "Token Acquired",
				// 	properties: {
				// 		token: tokenResponse.accessToken,
				// 		expiresOn: tokenResponse.expiresOn?.toLocaleString(),
				// 		fromCache: tokenResponse.fromCache,
				// 		username: tokenResponse.account.username,
				// 	},
				// });
			} else {
				//Token can be in the msal cache, but we haven't set it in the hook state store
				setExpiresOn(JSON.stringify(tokenResponse.expiresOn));
				// appInsights.trackEvent({
				// 	name: "Token Still in cache",
				// 	properties: {
				// 		token: tokenResponse.accessToken,
				// 		expiresOn: tokenResponse.expiresOn?.toLocaleString(),
				// 		fromCache: tokenResponse.fromCache,
				// 		username: tokenResponse.account.username,
				// 	},
				// });
			}
		} catch (error) {
			if (error instanceof InteractionRequiredAuthError) {
				console.log("Silent token acquisition failed, interaction required");
				// appInsights.trackEvent({ name: "Silent token acquisition failed, interaction required" });
			}
			console.log("Failed to acquire Token");
			console.error(error);
			// appInsights.trackException({ exception: error });
		}
	}, [isOnline, account, instance, accessTokenConfig, authorize]);

	// Acquire a token if there is no token or the token has expired
	// This should be called via navs in ProtectedRoute
	useEffect(() => {
		if (authorization?.accessToken === null && initialized && !seleniumSessionStorage.tokensInSessionStorage) {
			// appInsights.trackEvent({ name: "New Token for redux" });
			console.log("New Token for redux");
			acquireToken();
		}
	}, [
		instance,
		authorization?.accessToken,
		authorization.expiresOn,
		acquireToken,
		isOnline,
		initialized,
		seleniumAccount.usingSelenium,
		seleniumSessionStorage.tokensInSessionStorage,
	]);

	// Set up a timeout to acquire a new token before the current one expires
	// only run this if we are in a production build, otherwise we are local and instances are short
	useEffect(() => {
		if (expiresOn && !skipRefresh) {
			const { timeToExpireInMilliseconds } = getExpirationTimes(expiresOn);

			// appInsights.trackEvent({
			// 	name: "Token timeout set",
			// 	properties: { willTimeoutAt: new Date(currentTime.getTime() + timeToExpireInMilliseconds).toLocaleString() },
			// });
			const timeout = setTimeout(() => {
				acquireToken();
				// appInsights.trackEvent({
				// 	name: "Token has expired",
				// 	properties: { triggeredBy: "setTimeout", expiresOn: expiresOnDt.toLocaleString() },
				// });
			}, timeToExpireInMilliseconds);
			return () => {
				clearTimeout(timeout);
				// appInsights.trackEvent({
				// 	name: "Token timeout cleared",
				// 	properties: { triggeredBy: "cleanup", expiresOn: expiresOnDt.toLocaleString() },
				// });
			};
		}
	}, [expiresOn, acquireToken, skipRefresh]);

	return { isMsalAuthenticated };
}
