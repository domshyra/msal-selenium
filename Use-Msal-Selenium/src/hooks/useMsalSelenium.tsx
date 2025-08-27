import { checkForSeleniumTokensInSessionStorage, setTokenForSelenium } from "@authentication/authorization";
import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { setMsalInitialized } from "@redux/slices/msalSelenium";
import { useCallback, useEffect, useState } from "react";
import { setMsalInitialized } from "@redux/slices/msalSelenium";
import { useMsal } from "@azure/msal-react";
import { useAccessTokenConfig } from "./useAccessTokenConfig";
import { useAuthorizeForRedux } from "./useAuthorizeForRedux";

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

	const initialized = useAppSelector((state) => state.msalSelenium.msal.initialized);
	const setMsalInitializedCallback = useCallback((value: boolean) => dispatch(setMsalInitialized(value)), [dispatch]);

	//TODO: make this it's own hook
	// Initialize MSAL instance
	useEffect(() => {
		const initializeMsal = async () => {
			await instance.initialize();
			setMsalInitializedCallback(true);
		};
		if (!initialized) {
			// Only initialize if MSAL is not already initialized
			initializeMsal();
		}
	}, [instance, setMsalInitializedCallback, initialized]);

	const accessTokenConfig = useAccessTokenConfig(scopes, tenantId);

	// This use effect is specifically for Selenium testing, which uses session storage to set tokens
	useEffect(() => {
		const selenium = async () => {
			if (initialized && checkForSeleniumTokensInSessionStorage() && !skip) {
				const externalTokenResult = await setTokenForSelenium(); //tokens will be removed from session storage after this call
				if (externalTokenResult) {
					//If we have a token, we can set it in the redux store
					instance.setActiveAccount(externalTokenResult.account);
					const tokenResponse = await instance.acquireTokenSilent(accessTokenConfig(externalTokenResult.account));
					authorize(tokenResponse);
					setExpiresOn(JSON.stringify(tokenResponse.expiresOn));
				} else {
					console.warn("No token found for Selenium testing");
				}
			}
		};
		selenium();
	}, [accessTokenConfig, authorize, dispatch, initialized, instance, skip]);

	return { expiresOn, initialized };
}
