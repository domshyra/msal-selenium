import {
	SELENIUM_ACCESS_TOKEN_KEY,
	SELENIUM_ACCOUNT_KEY,
	SELENIUM_ID_TOKEN_KEY,
	SELENIUM_REFRESH_TOKEN_KEY,
	USING_MSAL_SELENIUM_FALCON,
} from "@constants/common";
import { useEffect, useState } from "react";

import { AccountInfo } from "@azure/msal-browser";
import { checkForSeleniumTokensInSessionStorage } from "@authentication/selenium";
import { useCallback } from "react";
import { useIsAuthenticated } from "@azure/msal-react";
import useSelectorMsal from "./useSelectorMsal";

export type SeleniumAccount = {
	usingSelenium: boolean;
	account?: AccountInfo;
	version: number;
};
type SeleniumSessionStorageTokens = {
	tokensInSessionStorage: boolean;
	version: number;
};
//TODO these name could be named better and have summaries
export type CheckForResponseType = {
	accountToUse: AccountInfo | undefined;
	clearSeleniumSessionStorage: () => void;
	msalAuthenticated: boolean;
	renderMsalTemplateSection: boolean;
	renderForMsalSelenium: boolean;
	seleniumAccount: SeleniumAccount;
	seleniumSessionStorage: SeleniumSessionStorageTokens;
	userIsInteractive: boolean;
};
/**
 * Custom hook to check for Selenium tokens in session storage.
 * @returns An object containing:
 *  - seleniumSessionStorage: Information about whether Selenium tokens are in session storage and a version number.
 *  - seleniumAccount: Information about whether the Selenium Falcon is being used, the associated account (if any), and a version number.
 *  - clearSeleniumSessionStorage: Function to clear all Selenium-related tokens from session storage.
 *  - userIsInteractive: Boolean indicating if the user is interactive (not using Selenium and no tokens in session storage, and MSAL is initialized).
 */
function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType {
	const msalInitialized = useSelectorMsal().initialized;
	const [usingSeleniumTokensVersion, setUsingSeleniumTokensVersion] = useState(0);
	const [seleniumTokensInSessionStorage, setSeleniumTokensInSessionStorage] = useState(0);

	// set up a listener for when these selenium storage session items change
	useEffect(() => {
		const handler = (event: StorageEvent) => {
			if (event.storageArea === window.sessionStorage && event.key === USING_MSAL_SELENIUM_FALCON) {
				setUsingSeleniumTokensVersion((v) => v + 1);
			} else if (event.storageArea === window.sessionStorage && event.key === SELENIUM_ACCESS_TOKEN_KEY) {
				setSeleniumTokensInSessionStorage((v) => v + 1);
			}
		};
		//BrowserCacheLocation.SessionStorage
		window.addEventListener("storage", handler);
		return () => window.removeEventListener("storage", handler);
	}, []);

	// Clear every selenium token we use
	const clearTheFalconStorage = useCallback(() => {
		window.sessionStorage.removeItem(SELENIUM_ID_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCOUNT_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_REFRESH_TOKEN_KEY);
		window.sessionStorage.removeItem(USING_MSAL_SELENIUM_FALCON);
	}, []);

	const checkForSeleniumTokens = useCallback(() => {
		const tokensInSessionStorage = checkForSeleniumTokensInSessionStorage();
		return {
			tokensInSessionStorage,
			version: seleniumTokensInSessionStorage,
		};
	}, [seleniumTokensInSessionStorage]);

	// Check for the Selenium Falcon token, this is a session storage item set after the other 4 tokens are loaded
	const usingSeleniumAccount = useCallback(() => {
		const defaultSeleniumResponse: SeleniumAccount = { usingSelenium: false, version: usingSeleniumTokensVersion };
		const json = JSON.parse(window.sessionStorage.getItem(USING_MSAL_SELENIUM_FALCON) ?? JSON.stringify(defaultSeleniumResponse));
		return {
			usingSelenium: json.usingSelenium,
			account: json.account,
			version: usingSeleniumTokensVersion,
		};
	}, [usingSeleniumTokensVersion]);

	const seleniumTokensExist = checkForSeleniumTokens();
	const theSeleniumFalcon = usingSeleniumAccount();
	const accountToUse = theSeleniumFalcon?.usingSelenium ? theSeleniumFalcon.account : undefined;
	const msalAuthenticated = useIsAuthenticated(accountToUse);
	const userIsInteractive = !theSeleniumFalcon.usingSelenium && !seleniumTokensExist.tokensInSessionStorage && msalInitialized;
	const renderMsalTemplateSection = userIsInteractive && !msalAuthenticated;

	return {
		accountToUse,
		clearSeleniumSessionStorage: clearTheFalconStorage,
		msalAuthenticated,
		renderForMsalSelenium: msalAuthenticated,
		renderMsalTemplateSection,
		seleniumAccount: theSeleniumFalcon,
		seleniumSessionStorage: seleniumTokensExist,
		userIsInteractive,
	};
}

export default useCheckForSeleniumTokensInSessionStorage;
