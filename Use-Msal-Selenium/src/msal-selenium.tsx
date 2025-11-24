import {
	CheckForResponseType,
	useCheckForSeleniumTokensInSessionStorage as useCheckForSeleniumTokensInSessionStorageInternal,
} from "@hooks/useCheckForSeleniumTokensInSessionStore";
import React, { useReducer } from "react";
import msalSeleniumReducer, { initialState } from "./reducers/msalSeleniumReducer";

import { AadTokenResponse } from "@_types/authorization";
import { Configuration } from "@azure/msal-browser";
import MsalSeleniumContext from "@context/msalSeleniumContext";
import { loginWithBearerToken as loginWithBearerTokenInternal } from "@authentication/authorization";
import useAuthenticationInternal from "@hooks/useAuthentication";
import useHandleMsalSeleniumLogoutInternal from "@hooks/useHandleMsalSeleniumLogout";
import { useMsalSelenium as useMsalSeleniumInternal } from "@hooks/useMsalSelenium";

//TODO! export htose is a better way as to not redefine the types each time

// #region hooks
/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant ID for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
function useMsalSelenium(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	skip?: boolean,
	showLogs?: boolean
): {
	expiresOn: string | null;
} {
	return useMsalSeleniumInternal(msalConfig, tenantId, scopes, skip, showLogs);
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
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant Id.
 * @param scopes - The scopes associated with the access token.
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 */
function useAuthentication(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	isOnline?: boolean,
	showLogs?: boolean,
	skipSelenium?: boolean,
	skipRefresh?: boolean
): void {
	return useAuthenticationInternal(msalConfig, tenantId, scopes, isOnline, showLogs, skipSelenium, skipRefresh);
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
 * @param clientId - The app registration client Id.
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

// #region provider and context
export const MsalSeleniumProvider = ({ children }: React.PropsWithChildren<object>) => {
	const [state, dispatch] = useReducer(msalSeleniumReducer, initialState);

	return <MsalSeleniumContext.Provider value={{ state, dispatch }}>{children}</MsalSeleniumContext.Provider>;
};
//TODO! figure out how to do the whole thing like this but get the jsdocs workijng for the types
export { default as useSelectorMsal } from "@hooks/useSelectorMsal";
export { default as useSelectorAuthentication } from "@hooks/useSelectorAuthentication";

//#endregion

export { loginWithBearerToken, useAuthentication, useCheckForSeleniumTokensInSessionStorage, useHandleMsalSeleniumLogout, useMsalSelenium };
