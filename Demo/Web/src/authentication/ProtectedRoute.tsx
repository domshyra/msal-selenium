import { AuthenticatedTemplate, useMsal, useMsalAuthentication } from "@azure/msal-react";
import { InteractionRequiredAuthError, InteractionType } from "@azure/msal-browser";
import { useCallback, useEffect } from "react";

import Forbidden from "@pages/Forbidden";
import { Outlet } from "react-router-dom";
import { scopes } from "./msalConfig";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const { accounts } = useMsal();
	const account = accounts[0];
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const userHasRoles = (authorization.userRoles?.length ?? 0) > 0;
	//Trigger the auto msal login
	const { login, error } = useMsalAuthentication(InteractionType.Silent, { scopes }, account);
	const { seleniumTokensInSessionStorage, usingSeleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();

	useEffect(() => {
		if (error instanceof InteractionRequiredAuthError) {
			console.log("Msal account", account);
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
	}, [account, error, login, seleniumTokensInSessionStorage, usingSeleniumFalcon]);

	// return <AuthenticatedTemplate children={authorization.accessToken && userHasRoles ? <Outlet /> : <Loading open={true} />} />;

	// if (!authenticated) {
	// 	login(InteractionType.Redirect, { scopes });
	// }

	const showAuthenticatedAndAuthorizedContent = useCallback(
		() => authorization.accessToken && userHasRoles,
		[authorization.accessToken, userHasRoles]
	);

	// // authenticated but not authorized
	// if (!showAuthenticatedAndAuthorizedContent()) {
	// 	navigate(forbidden);
	// }

	//This should be equivalent to authenticated = useIsAuthenticated(account)
	return <AuthenticatedTemplate {...account} children={showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />} />;

	// return <Outlet />;
}

export default ProtectedRoute;
