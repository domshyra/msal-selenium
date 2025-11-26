import { useEffect, useState } from "react";

import { setTokenForSelenium } from "@authentication/selenium";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAuthorizeForContext } from "./useAuthorizeForContext";
import useCheckForSeleniumTokensInSessionStorage from "./useCheckForSeleniumTokensInSessionStore";
import useInitializeMsal from "./useInitializeMsal";
import { useMsal } from "@azure/msal-react";
import useMsalSeleniumConfiguration from "./useMsalSeleniumConfiguration";
import useMsalSeleniumDispatch from "./useMsalSeleniumDispatch";

/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param tenantId - The tenant ID for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
function useMsalSelenium(skip?: boolean, showLogs: boolean = false) {
	const { instance } = useMsal();
	const authorize = useAuthorizeForContext();
	const dispatch = useMsalSeleniumDispatch();
	const [expiresOn, setExpiresOn] = useState<null | string>(null);
	const { configuration: msalConfig, tenantId, scopes } = useMsalSeleniumConfiguration();

	const initialized = useInitializeMsal();
	const accessTokenConfig = useAccessTokenConfig();

	const { seleniumSessionStorage, seleniumAccount } = useCheckForSeleniumTokensInSessionStorage();

	// This use effect is specifically for Selenium testing, which uses session storage to set tokens
	useEffect(() => {
		const selenium = async () => {
			if (initialized && seleniumSessionStorage.tokensInSessionStorage && !skip) {
				const externalTokenResult = await setTokenForSelenium(msalConfig, tenantId, scopes, showLogs); //tokens will be removed from session storage after this call
				if (externalTokenResult) {
					//If we have a token, we can set it in the redux store
					instance.setActiveAccount(externalTokenResult.account);
					const tokenResponse = await instance.acquireTokenSilent(accessTokenConfig(externalTokenResult.account));
					authorize(tokenResponse);
					setExpiresOn(JSON.stringify(tokenResponse.expiresOn));
					console.log("Using Selenium set");
				} else {
					console.warn("Saw selenium session items but no valid token found");
				}
			}
		};
		selenium();
		if (seleniumAccount.usingSelenium) {
			console.log("Using the Selenium Falcon, skipping msal login");
		}
	}, [
		accessTokenConfig,
		authorize,
		dispatch,
		initialized,
		instance,
		msalConfig,
		scopes,
		seleniumAccount,
		seleniumSessionStorage.tokensInSessionStorage,
		skip,
		tenantId,
		showLogs,
	]);

	return { expiresOn };
}

export default useMsalSelenium;
