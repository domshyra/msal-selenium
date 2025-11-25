import { AadTokenResponse, MsalSeleniumConfiguration } from "@_types/authorization";
import {
	CheckForResponseType,
	useCheckForSeleniumTokensInSessionStorage as useCheckForSeleniumTokensInSessionStorageInternal,
} from "@hooks/useCheckForSeleniumTokensInSessionStore";
import { PropsWithChildren, useEffect, useReducer } from "react";
import msalSeleniumReducer, { initialState, setConfigurationAction } from "./reducers/msalSeleniumReducer";

import { AccountInfo } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import MsalSeleniumContext from "@context/msalSeleniumContext";
import { loginWithBearerToken as loginWithBearerTokenInternal } from "@authentication/authorization";
import useHandleMsalSeleniumLogoutInternal from "@hooks/useHandleMsalSeleniumLogout";
import useMsalSeleniumAuthenticationInternal from "@hooks/useMsalSeleniumAuthentication";
import { useMsalSelenium as useMsalSeleniumInternal } from "@hooks/useMsalSelenium";

//TODO! export htose is a better way as to not redefine the types each time

// #region hooks
/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
function useMsalSelenium(
	skip?: boolean,
	showLogs?: boolean
): {
	expiresOn: string | null;
} {
	return useMsalSeleniumInternal(skip, showLogs);
}

/**
 * Custom hook to handle MSAL and Selenium logout.
 * @returns A function to handle logout.
 */
function useHandleMsalSeleniumLogout() {
	return useHandleMsalSeleniumLogoutInternal();
}

/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param account - The account information for the user. accounts[0] from useMsal().
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 * @returns An object indicating if the user is MSAL authenticated.
 */
function useMsalSeleniumAuthentication(
	account: AccountInfo,
	isOnline?: boolean,
	showLogs?: boolean,
	skipSelenium?: boolean,
	skipRefresh?: boolean
): {
	isMsalAuthenticated: boolean;
} {
	return useMsalSeleniumAuthenticationInternal(account, isOnline, showLogs, skipSelenium, skipRefresh);
}

/**
 * Custom hook to check for Selenium tokens in session storage.
 * @returns An object containing:
 *  - seleniumSessionStorage: Information about whether Selenium tokens are in session storage and a version number.
 *  - seleniumAccount: Information about whether the Selenium Falcon is being used, the associated account (if any), and a version number.
 *  - clearSeleniumSessionStorage: Function to clear all Selenium-related tokens from session storage.
 *  - userIsInteractive: Boolean indicating if the user is interactive (not using Selenium and no tokens in session storage, and MSAL is initialized).
 */
function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType {
	return useCheckForSeleniumTokensInSessionStorageInternal();
}
// #endregion

// #region utils
/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 */
const loginWithBearerToken: (token: AadTokenResponse, scopes: string[], clientId: string) => Promise<void> = async (token, scopes, clientId) => {
	try {
		await loginWithBearerTokenInternal(token, scopes, clientId);
		console.log("Login successful");
	} catch (error) {
		console.error("Login failed", error);
		throw error;
	}
};
// #endregion
export type MsalSeleniumProviderProps = PropsWithChildren<{
	configuration: MsalSeleniumConfiguration;
}>;

// #region provider and context
export const MsalSeleniumProvider = ({ configuration, children }: MsalSeleniumProviderProps) => {
	const [state, dispatch] = useReducer(msalSeleniumReducer, initialState);

	useEffect(() => {
		if (configuration) {
			dispatch({ type: setConfigurationAction, payload: configuration });
		}
	}, [configuration]);

	return (
		<MsalProvider instance={configuration.instance}>
			<MsalSeleniumContext.Provider value={{ state, dispatch }}>{children}</MsalSeleniumContext.Provider>
		</MsalProvider>
	);
};
//TODO! figure out how to do the whole thing like this but get the jsdocs working for the types
export { default as useSelectorAuthentication } from "@hooks/useSelectorAuthentication";
export { default as useSelectorMsal } from "@hooks/useSelectorMsal";

//#endregion

export {
	loginWithBearerToken,
	useCheckForSeleniumTokensInSessionStorage,
	useHandleMsalSeleniumLogout,
	useMsalSelenium,
	useMsalSeleniumAuthentication,
};

