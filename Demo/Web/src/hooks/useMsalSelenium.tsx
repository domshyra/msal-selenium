import { useEffect, useState } from "react";

import { setTokenForSelenium } from "@authentication/authorization";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAppDispatch } from "@redux/hooks";
import { useAuthorizeForRedux } from "./useAuthorizeForRedux";
import { useCheckForSeleniumTokensInSessionStorage } from "./useCheckForSeleniumTokensInSessionStore";
import useInitializeMsal from "./useInitializeMsal";
import { useMsal } from "@azure/msal-react";

/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param scopes - The scopes for which the token is requested.
 * @param tenantId - The tenant ID for the authentication.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @returns An object containing the token expiration time and initialization status.
 */
export function useMsalSelenium(scopes: string[], tenantId: string, skip?: boolean) {
	const { instance } = useMsal();
	const authorize = useAuthorizeForRedux();
	const dispatch = useAppDispatch();
	const [expiresOn, setExpiresOn] = useState<null | string>(null);

	const initialized = useInitializeMsal();
	const accessTokenConfig = useAccessTokenConfig(scopes, tenantId);

	const { seleniumSessionStorage, seleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();

	// This use effect is specifically for Selenium testing, which uses session storage to set tokens
	useEffect(() => {
		const selenium = async () => {
			if (initialized && seleniumSessionStorage.tokensInSessionStorage && !skip && !seleniumFalcon.usingSelenium) {
				const externalTokenResult = await setTokenForSelenium(instance); //tokens will be removed from session storage after this call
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
		if (seleniumFalcon.usingSelenium) {
			console.log("Using Selenium Falcon, skipping msal login");
		}
	}, [accessTokenConfig, authorize, dispatch, initialized, instance, seleniumSessionStorage.tokensInSessionStorage, skip, seleniumFalcon]);

	return { expiresOn, initialized };
}
