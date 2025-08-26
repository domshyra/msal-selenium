import { USING_THE_SELENIUM_FALCON, checkForSeleniumTokensInSessionStorage } from "@authentication/authorization";
import { useEffect, useState } from "react";

import { AccountInfo } from "@azure/msal-browser";
import { useCallback } from "react";

export type SeleniumFalcon = {
	usingSelenium: boolean;
	account: AccountInfo;
	version: number;
};

export type CheckForResponseType = {
	seleniumTokensInSessionStorage: boolean;
	usingSeleniumFalcon: SeleniumFalcon;
};

export function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType {
	const [version, setVersion] = useState(0);

	useEffect(() => {
		const handler = (event: StorageEvent) => {
			if (event.storageArea === window.sessionStorage && event.key === USING_THE_SELENIUM_FALCON) {
				setVersion((v) => v + 1);
			}
		};
		window.addEventListener("storage", handler);
		return () => window.removeEventListener("storage", handler);
	}, []);

	const checkForSeleniumTokens = useCallback(() => {
		return checkForSeleniumTokensInSessionStorage();
	}, []);

	const usingSeleniumFalcon = useCallback(() => {
		const json = JSON.parse(window.sessionStorage.getItem(USING_THE_SELENIUM_FALCON) ?? '{"usingSelenium": false}');
		return {
			usingSelenium: json.usingSelenium,
			account: json.account,
			version: version,
		};
	}, [version]);

	return {
		seleniumTokensInSessionStorage: checkForSeleniumTokens(),
		usingSeleniumFalcon: usingSeleniumFalcon(),
	};
}
