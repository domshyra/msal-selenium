import { useCallback, useEffect, useRef, useState } from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { getExpirationTimes } from "@tools/datetime";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAuthorizeForContext } from "./useAuthorizeForContext";
import useCheckForSeleniumTokensInSessionStorage from "./useCheckForSeleniumTokensInSessionStore";
import useInitializeMsal from "./useInitializeMsal";
import useMsalSelenium from "./useMsalSelenium";
import useSelectorAuthentication from "./useSelectorAuthentication";

// import { ReactPlugin, useAppInsightsContext } from "@microsoft/applicationinsights-react-js";
//TODO! add some way to track events or log if a user wants
//TODO! use mutiple accounts, but not for selneium testing
/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 * @returns An object containing the MSAL accounts, authentication status, interaction status, and MSAL instance.
 */
export default function useMsalSeleniumAuthentication(isOnline = true, showLogs: boolean = false, skipSelenium?: boolean, skipRefresh?: boolean) {
	const { instance, accounts, inProgress } = useMsal();
	const authorization = useSelectorAuthentication();
	const initialized = useInitializeMsal();
	const authorize = useAuthorizeForContext();
	const accessTokenConfig = useAccessTokenConfig();
	const selenium = useMsalSelenium(skipSelenium, showLogs);
	const [expiresOn, setExpiresOn] = useState<null | string>(initialized && selenium.expiresOn ? selenium.expiresOn : null);
	const { seleniumAccount, seleniumSessionStorage, accountToUse } = useCheckForSeleniumTokensInSessionStorage();
	const isMsalAuthenticated = useIsAuthenticated(accountToUse);
	const account = accounts[0];
	const intervalRef = useRef<number | null>(null);

	//logs for local and dev environments, and when using selenium to make it easier to debug token acquisition and expiration issues without having to rely solely on telemetry
	const shouldLogInfoToConsole = showLogs || seleniumAccount.usingSelenium;

	var dummyAppInsights: ReactPlugin = null;
	/**
	 * Acquire a token for the user
	 */
	const acquireToken = useCallback(async () => {
		if (!isOnline) {
			logTokenAttemptWhileOffline(accounts[0]?.username ?? "No Account set up yet", dummyAppInsights);
			return;
		}
		if (!account) {
			logNoAccountToAcquireToken(shouldLogInfoToConsole);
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
				logNewTokenAcquired(
					tokenResponse.expiresOn?.toLocaleString(),
					tokenResponse.fromCache,
					tokenResponse.account?.username,
					expiresOn?.toLocaleString() ?? "No expiresOn set in state",
					shouldLogInfoToConsole,
					dummyAppInsights
				);
			} else {
				//Token can be in the msal cache, but we haven't set it in the hook state store
				logTokenStillInCache(
					tokenResponse.expiresOn?.toLocaleString(),
					tokenResponse.fromCache,
					tokenResponse.account.username,
					"expiresOn is null in state",
					shouldLogInfoToConsole,
					dummyAppInsights
				);
			}
		} catch (error) {
			if (error instanceof InteractionRequiredAuthError) {
				logSilentTokenAcquisitionFailed(account?.username, expiresOn?.toLocaleString() ?? "No expiresOn set in state", appInsights);
			}
			logFailedToAcquireToken(error, account?.username, expiresOn?.toLocaleString() ?? "No expiresOn set in state", appInsights);
		}
	}, [isOnline, account, instance, accessTokenConfig, authorize]);

	// Acquire a token if there is no token or the token has expired
	// This should be called via navs in ProtectedRoute
	useEffect(() => {
		if (authorization?.accessToken === null && initialized && !seleniumSessionStorage.tokensInSessionStorage) {
			logNewToken(account?.username, shouldLogInfoToConsole, dummyAppInsights);
			acquireToken()?.then((response) => {
				setExpiresOn(response?.expiresOn ? JSON.stringify(response.expiresOn) : null);
			});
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
		if (expiresOn && intervalRef.current === null && !skipRefresh) {
			const { currentTime, timeToExpireInMilliseconds, expiresOnDt: expiresOnDate } = getExpirationTimes(expiresOn);
			// Refresh the token 25 milliseconds before it expires to account for any delays in the setInterval callback
			const refreshTokenCallTime = timeToExpireInMilliseconds - 25;
			logTokenTimeoutSet(
				new Date(currentTime.getTime() + timeToExpireInMilliseconds).toLocaleString(),
				account?.username,
				expiresOn?.toLocaleString() ?? "No expiresOn set in state",
				shouldLogInfoToConsole,
				dummyAppInsights
			);
			intervalRef.current = window.setInterval(() => {
				logTokenExpiredAcquiringNew(
					"setInterval",
					expiresOnDate.toLocaleString(),
					account?.username,
					expiresOn?.toLocaleString() ?? "No expiresOn set in state",
					shouldLogInfoToConsole,
					dummyAppInsights
				);
				acquireToken()?.then((response) => {
					setExpiresOn(response?.expiresOn ? JSON.stringify(response.expiresOn) : null);
				});
			}, refreshTokenCallTime);
			return () => {
				clearInterval(intervalRef.current!);
				intervalRef.current = null;
				logTokenTimeoutCleared(
					"cleanup",
					expiresOnDate.toLocaleString(),
					account?.username,
					expiresOn?.toLocaleString() ?? "No expiresOn set in state",
					shouldLogInfoToConsole,
					dummyAppInsights
				);
			};
		}
	}, [expiresOn, acquireToken, skipRefresh]);

	return { accounts, isMsalAuthenticated, inProgress, instance };
}
//#region Logging functions
/**
 * Logs when a token timeout is set.
 */
function logTokenTimeoutSet(
	willTimeoutAt: string,
	username: string | undefined,
	reactStateExpiresOn: string,
	shouldLogInfoToConsole: boolean,
	appInsights: ReactPlugin
) {
	const properties = { willTimeoutAt, username, reactStateExpiresOn };
	if (shouldLogInfoToConsole) {
		console.info("Token timeout set", properties);
	}
	appInsights.trackEvent({ name: "Token timeout set", properties });
}

/**
 * Logs when a token timeout is cleared.
 */
function logTokenTimeoutCleared(
	triggeredBy: string,
	expiresOn: string,
	username: string | undefined,
	reactStateExpiresOn: string,
	shouldLogInfoToConsole: boolean,
	appInsights: ReactPlugin
) {
	const properties = { triggeredBy, expiresOn, username, reactStateExpiresOn };
	if (shouldLogInfoToConsole) {
		console.trace("Token timeout cleared", properties);
	}
	appInsights.trackEvent({ name: "Token timeout cleared", properties });
}

/**
 * Logs when a token is expired and a new one is being acquired.
 */
function logTokenExpiredAcquiringNew(
	triggeredBy: string,
	expiresOn: string,
	username: string | undefined,
	reactStateExpiresOn: string,
	shouldLogInfoToConsole: boolean,
	appInsights: ReactPlugin
) {
	const properties = { triggeredBy, expiresOn, username, reactStateExpiresOn };
	if (shouldLogInfoToConsole) {
		console.trace("Token expired, acquiring new token", properties);
	}
	appInsights.trackEvent({ name: "Token expired, acquiring new token", properties });
}

/**
 * Logs when a new token is needed for redux.
 */
function logNewToken(username: string | undefined, shouldLogInfoToConsole: boolean, appInsights: ReactPlugin) {
	const properties = { username };
	if (shouldLogInfoToConsole) {
		console.info("New Token for redux", properties);
	}
	appInsights.trackEvent({ name: "New Token for redux", properties });
}

/**
 * Logs when a new token is acquired.
 */
function logNewTokenAcquired(
	expiresOn: string | undefined,
	fromCache: boolean,
	username: string | undefined,
	reactStateExpiresOn: string,
	shouldLogInfoToConsole: boolean,
	appInsights: ReactPlugin
) {
	const properties = { expiresOn, fromCache, username, reactStateExpiresOn };
	if (shouldLogInfoToConsole) {
		console.info("New token acquired", properties);
	}
	appInsights.trackEvent({ name: "New token acquired", properties });
}

/**
 * Logs when a token is still in cache.
 */
function logTokenStillInCache(
	expiresOn: string | undefined,
	fromCache: boolean,
	username: string,
	reactStateExpiresOn: string,
	shouldLogInfoToConsole: boolean,
	appInsights: ReactPlugin
) {
	const properties = { expiresOn, fromCache, username, reactStateExpiresOn };
	if (shouldLogInfoToConsole) {
		console.info("Token still in cache", properties);
	}
	appInsights.trackEvent({ name: "Token still in cache", properties });
}

/**
 * Logs bearer token for debugging purposes. Only logs in local or dev environments to avoid leaking tokens in production logs.
 */
function logBearerToken(token: string | undefined, username: string | undefined, shouldLogInfoToConsole: boolean) {
	if (shouldLogInfoToConsole) {
		console.log("Bearer Token:", token, "Username:", username);
	}
}
/**
 * Logs when no account is available to acquire a token for.
 */
function logNoAccountToAcquireToken(shouldLogInfoToConsole: boolean) {
	if (shouldLogInfoToConsole) {
		console.warn("No account available to acquire token for");
	}
}

/**
 * Logs when token acquisition fails with an error.
 */
function logFailedToAcquireToken(
	error: Error | IAutoExceptionTelemetry | undefined,
	username: string | undefined,
	reactStateExpiresOn: string,
	appInsights: ReactPlugin
) {
	const errorProperties = {
		message: "Failed to acquire token",
		username,
		reactStateExpiresOn,
	};
	console.error("Failed to acquire Token");
	console.error(error, errorProperties);
	appInsights.trackException({
		exception: error,
		properties: errorProperties,
	});
}
/**
 * Logs when a token attempt is made while offline.
 */
function logTokenAttemptWhileOffline(username: string | undefined, appInsights: ReactPlugin) {
	const properties = { username };
	appInsights.trackEvent({ name: "Token Attempt while offline", properties });
}

/**
 * Logs when silent token acquisition fails and interaction is required.
 */
function logSilentTokenAcquisitionFailed(username: string | undefined, reactStateExpiresOn: string, appInsights: ReactPlugin) {
	const properties = { username, reactStateExpiresOn };
	console.warn("Silent token acquisition failed, interaction required", properties);
	appInsights.trackEvent({ name: "Silent token acquisition failed, interaction required", properties });
}


//#endregion
