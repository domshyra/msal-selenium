import { IPublicClientApplication } from "@azure/msal-browser";
import { setLogout } from "@redux/slices/msalSelenium";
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
	const dispatch = useDispatch();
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
			dispatch(setLogout());
			if (seleniumAccount.usingSelenium) {
				// Clear Selenium tokens from session storage
				clearSeleniumSessionStorage();
			}
		};
		handleLogout(instance);
	}, [dispatch, instance, seleniumAccount, clearSeleniumSessionStorage]);
};

export default useHandleMsalSeleniumLogout;
