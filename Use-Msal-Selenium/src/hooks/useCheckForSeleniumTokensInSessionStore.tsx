import { checkForSeleniumTokensInSessionStorage } from "@authentication/authorization";
import { useCallback } from "react";

export function useCheckForSeleniumTokensInSessionStorage() {
	return useCallback(() => {
		return checkForSeleniumTokensInSessionStorage();
	}, []);
}
