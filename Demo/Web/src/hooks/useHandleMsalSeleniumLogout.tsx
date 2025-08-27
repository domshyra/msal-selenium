import { NavigateOptions, To, useNavigate } from "react-router-dom";

import { IPublicClientApplication } from "@azure/msal-browser";
import { logout } from "@constants/routes";
import { setLogout } from "@redux/slices/authorization";
import { useCallback } from "react";
import { useCheckForSeleniumTokensInSessionStorage } from "./useCheckForSeleniumTokensInSessionStore";
import { useDispatch } from "react-redux";
import { useMsal } from "@azure/msal-react";

/**
 * Custom hook to handle MSAL and Selenium logout.
 * @returns A function to handle logout.
 */
const useHandleMsalSeleniumLogout = () => {
	const { instance } = useMsal();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { seleniumAccount, clearSeleniumSessionStorage: clearUsingSeleniumTokens } = useCheckForSeleniumTokensInSessionStorage();

	return useCallback(() => {
		const handleLogout = async (instance: IPublicClientApplication, navigate: (to: To, options?: NavigateOptions) => void) => {
			//This will clear the session cache.
			await instance.logoutRedirect({
				//Prevent redirect to Azure logout page so user doesn't log out of AAD entirely.
				onRedirectNavigate: () => {
					return false;
				},
			});
			dispatch(setLogout());
			if (seleniumAccount.usingSelenium) {
				// Clear Selenium tokens from session storage
				clearUsingSeleniumTokens();
			}
			navigate(logout);
		};
		handleLogout(instance, navigate);
	}, [dispatch, instance, navigate, seleniumAccount, clearUsingSeleniumTokens]);
};

export default useHandleMsalSeleniumLogout;
