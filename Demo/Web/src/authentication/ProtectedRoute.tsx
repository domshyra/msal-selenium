import { AuthenticatedTemplate, useIsAuthenticated, useMsal, useMsalAuthentication } from "@azure/msal-react";
import { InteractionRequiredAuthError, InteractionType } from "@azure/msal-browser";
import { useCallback, useEffect } from "react";

import Forbidden from "@pages/Forbidden";
import { Outlet } from "react-router-dom";
import { a } from "vitest/dist/chunks/suite.d.FvehnV49.js";
import { scopes } from "./msalConfig";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const { accounts, instance } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const userHasRoles = (authorization.userRoles?.length ?? 0) > 0;
	//Trigger the auto msal login
	const { seleniumTokensInSessionStorage, usingSeleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();
	const { login, error, result } = useMsalAuthentication(InteractionType.Silent, {
		scopes,
		account: usingSeleniumFalcon?.usingSelenium ? usingSeleniumFalcon.account : undefined,
	});
	const accountToUse = usingSeleniumFalcon?.usingSelenium ? usingSeleniumFalcon.account : result?.account;
	const msalAuthenticated = useIsAuthenticated(accountToUse);

	useEffect(() => {
		if (error instanceof InteractionRequiredAuthError) {
			console.log("Msal accounts", accounts);
			console.log("Silent token acquisition failed, redirecting to login");
			console.error(error);
			console.log("Selenium tokens in session storage:", seleniumTokensInSessionStorage);
			console.log("Using Selenium Falcon:", usingSeleniumFalcon);
			// eslint-disable-next-line no-debugger
			debugger;
			login(InteractionType.Redirect, { scopes });
		}
		//Note: this bit of code will create an infinite loop to ms login if you have loaded a selenium token
		// else if (error instanceof InteractionRequiredAuthError && authenticated) {
		// 	login(InteractionType.Popup, { scopes, account: account });
		// }
	}, [accounts, error, login, seleniumTokensInSessionStorage, usingSeleniumFalcon]);

	// return <AuthenticatedTemplate children={authorization.accessToken && userHasRoles ? <Outlet /> : <Loading open={true} />} />;

	// if (!authenticated) {
	// 	login(InteractionType.Redirect, { scopes });
	// }

	const showAuthenticatedAndAuthorizedContent = useCallback(
		() => authorization.accessToken && userHasRoles,
		[authorization.accessToken, userHasRoles]
	);

	useEffect(() => {
		if (accountToUse) {
			console.log("Setting active account:", accountToUse);
			instance.setActiveAccount(accountToUse);
		}
	}, [accountToUse, instance]);

	useEffect(() => {
		if (msalAuthenticated) {
			console.log("MSAL is authenticated");
		} else {
			console.log("MSAL is not authenticated");
		}
	}, [msalAuthenticated]);

	//This should be equivalent to authenticated = useIsAuthenticated(account)
	return <AuthenticatedTemplate children={showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />} />;

	// return <Outlet />;
}

export default ProtectedRoute;
