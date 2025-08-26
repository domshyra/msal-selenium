import { SELENIUM_ACCESS_TOKEN_KEY, USING_THE_SELENIUM_FALCON, checkForSeleniumTokensInSessionStorage } from "@authentication/authorization";
import { useEffect, useState } from "react";

import { AccountInfo } from "@azure/msal-browser";
import { useCallback } from "react";

export type SeleniumFalcon = {
	usingSelenium: boolean;
	account: AccountInfo;
	version: number;
};
export type SeleniumSessionStorageTokens = {
	tokensInSessionStorage: boolean;
	version: number;
};
export type CheckForResponseType = {
	seleniumSessionStorage: SeleniumSessionStorageTokens;
	seleniumFalcon: SeleniumFalcon;
};

export function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType {
	const [usingSeleniumTokensVersion, setUsingSeleniumTokensVersion] = useState(0);
	const [seleniumTokensInSessionStorage, setSeleniumTokensInSessionStorage] = useState(0);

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

	const checkForSeleniumTokens = useCallback(() => {
		const tokensInSessionStorage = checkForSeleniumTokensInSessionStorage();
		return {
			tokensInSessionStorage,
			version: seleniumTokensInSessionStorage,
		};
	}, [seleniumTokensInSessionStorage]);

	const usingSeleniumFalcon = useCallback(() => {
		const json = JSON.parse(window.sessionStorage.getItem(USING_THE_SELENIUM_FALCON) ?? '{"usingSelenium": false}');
		return {
			usingSelenium: json.usingSelenium,
			account: json.account,
			version: usingSeleniumTokensVersion,
		};
	}, [usingSeleniumTokensVersion]);

	return {
		seleniumSessionStorage: checkForSeleniumTokens(),
		seleniumFalcon: usingSeleniumFalcon(),
	};
}
