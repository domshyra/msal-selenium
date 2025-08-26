import { USING_THE_SELENIUM_FALCON, checkForSeleniumTokensInSessionStorage } from "@authentication/authorization";

import { useCallback } from "react";

export function useCheckForSeleniumTokensInSessionStorage() {
	const checkForSeleniumTokens = useCallback(() => {
		return checkForSeleniumTokensInSessionStorage();
	}, []);

	const usingSeleniumFalcon = useCallback(() => {
		return JSON.parse(window.sessionStorage.getItem(USING_THE_SELENIUM_FALCON) ?? '{"usingSelenium": false}').usingSelenium;
	}, []);

	return {
		seleniumTokensInSessionStorage: checkForSeleniumTokens(),
		usingSeleniumFalcon: usingSeleniumFalcon(),
	};
}
