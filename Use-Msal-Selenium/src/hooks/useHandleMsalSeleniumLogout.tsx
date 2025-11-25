import { IPublicClientApplication } from "@azure/msal-browser";
import { setLogout } from "@reducers/msalSeleniumReducer";
import { useCallback } from "react";
import { useCheckForSeleniumTokensInSessionStorage } from "./useCheckForSeleniumTokensInSessionStore";
import useMsalSeleniumConfiguration from "./useMsalSeleniumConfiguration";
import useMsalSeleniumDispatch from "./useMsalSeleniumDispatch";

/**
 * Custom hook to handle MSAL and Selenium logout.
 * @returns A function to handle logout.
 */
const useHandleMsalSeleniumLogout = () => {
	const { instance } = useMsalSeleniumConfiguration();
	const dispatch = useMsalSeleniumDispatch();
	const { seleniumAccount, clearSeleniumSessionStorage } = useCheckForSeleniumTokensInSessionStorage();

	return useCallback(() => {
		const handleLogout = async (instance: IPublicClientApplication) => {
			//This will clear the session cache.
			await instance.logoutRedirect({
				//Prevent redirect to Azure logout page so user doesn't log out of AAD entirely.
				onRedirectNavigate: () => {
					return false;
				},
			});
			setLogout(dispatch);
			if (seleniumAccount.usingSelenium) {
				// Clear Selenium tokens from session storage
				clearSeleniumSessionStorage();
			}
		};
		handleLogout(instance);
	}, [dispatch, instance, seleniumAccount, clearSeleniumSessionStorage]);
};

export default useHandleMsalSeleniumLogout;
