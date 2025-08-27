import {
	SELENIUM_ACCESS_TOKEN_KEY,
	SELENIUM_ACCOUNT_KEY,
	SELENIUM_ID_TOKEN_KEY,
	SELENIUM_REFRESH_TOKEN_KEY,
	USING_THE_SELENIUM_FALCON,
	checkForSeleniumTokensInSessionStorage,
} from "@authentication/authorization";
import { useEffect, useState } from "react";

import { AccountInfo } from "@azure/msal-browser";
import { useCallback } from "react";

export type SeleniumFalcon = {
	usingSelenium: boolean;
	account?: AccountInfo;
	version: number;
};
export type SeleniumSessionStorageTokens = {
	tokensInSessionStorage: boolean;
	version: number;
};
export type CheckForResponseType = {
	seleniumSessionStorage: SeleniumSessionStorageTokens;
	seleniumFalcon: SeleniumFalcon;
	clearSeleniumSessionStorage: () => void;
};

/**
 * Custom hook to check for Selenium tokens in session storage.
 * @returns An object containing information about Selenium session storage and Falcon usage.
 */
export function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType {
	const [usingSeleniumTokensVersion, setUsingSeleniumTokensVersion] = useState(0);
	const [seleniumTokensInSessionStorage, setSeleniumTokensInSessionStorage] = useState(0);

	// set up a listener for when these selenium storage session items change
	useEffect(() => {
		const handler = (event: StorageEvent) => {
			if (event.storageArea === window.sessionStorage && event.key === USING_THE_SELENIUM_FALCON) {
				setUsingSeleniumTokensVersion((v) => v + 1);
			} else if (event.storageArea === window.sessionStorage && event.key === SELENIUM_ACCESS_TOKEN_KEY) {
				setSeleniumTokensInSessionStorage((v) => v + 1);
			}
		};
		window.addEventListener("storage", handler);
		return () => window.removeEventListener("storage", handler);
	}, []);

	// Clear every selenium token we use
	const clearTheFalconStorage = useCallback(() => {
		window.sessionStorage.removeItem(SELENIUM_ID_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCOUNT_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_REFRESH_TOKEN_KEY);
		window.sessionStorage.removeItem(USING_THE_SELENIUM_FALCON);
	}, []);

	const checkForSeleniumTokens = useCallback(() => {
		const tokensInSessionStorage = checkForSeleniumTokensInSessionStorage();
		return {
			tokensInSessionStorage,
			version: seleniumTokensInSessionStorage,
		};
	}, [seleniumTokensInSessionStorage]);

	// Check for the Selenium Falcon token, this is a session storage item set after the other 4 tokens are loaded
	const usingSeleniumFalcon = useCallback(() => {
		const defaultSeleniumResponse: SeleniumFalcon = { usingSelenium: false, version: usingSeleniumTokensVersion };
		const json = JSON.parse(window.sessionStorage.getItem(USING_THE_SELENIUM_FALCON) ?? JSON.stringify(defaultSeleniumResponse));
		return {
			usingSelenium: json.usingSelenium,
			account: json.account,
			version: usingSeleniumTokensVersion,
		};
	}, [usingSeleniumTokensVersion]);

	return {
		seleniumSessionStorage: checkForSeleniumTokens(),
		seleniumFalcon: usingSeleniumFalcon(),
		clearSeleniumSessionStorage: clearTheFalconStorage,
	};
}
