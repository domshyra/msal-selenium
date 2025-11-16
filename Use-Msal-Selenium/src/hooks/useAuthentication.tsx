import { Configuration, InteractionRequiredAuthError } from "@azure/msal-browser";
import { useCallback, useEffect } from "react";

import { getExpirationTimes } from "@tools/datetime";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAppSelector } from "@redux/hooks";
import { useAuthorizeForRedux } from "./useAuthorizeForRedux";
import { useCheckForSeleniumTokensInSessionStorage } from "./useCheckForSeleniumTokensInSessionStore";
import useInitializeMsal from "./useInitializeMsal";
import { useMsal } from "@azure/msal-react";
import { useMsalSelenium } from "./useMsalSelenium";
import { useState } from "react";

//TODO! add some way to track events or log if a user wants

/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant Id.
 * @param scopes - The scopes associated with the access token.
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 */
export default function useAuthentication(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	isOnline = true,
	showLogs: boolean = false,
	skipSelenium?: boolean,
	skipRefresh?: boolean
) {
	const authorization = useAppSelector((state) => state.msalSelenium.authorization);
	const initialized = useInitializeMsal();
	const { instance, accounts } = useMsal();
	const [expiresOn, setExpiresOn] = useState<null | string>(null);
	const authorize = useAuthorizeForRedux();
	const accessTokenConfig = useAccessTokenConfig(tenantId, scopes);
	const selenium = useMsalSelenium(msalConfig, tenantId, scopes, skipSelenium, showLogs);
	const { seleniumAccount, seleniumSessionStorage } = useCheckForSeleniumTokensInSessionStorage();
	const account = accounts[0];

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
		} catch (error: any) {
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
		accounts,
		instance,
		accounts.length,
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
}
