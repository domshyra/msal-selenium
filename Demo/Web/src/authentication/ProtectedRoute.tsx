import { AuthenticatedTemplate, MsalAuthenticationTemplate, useIsAuthenticated, useMsal } from "@azure/msal-react";
import { msalConfig, scopes, tenantId } from "./msalConfig";
import { useCallback, useEffect } from "react";

import Forbidden from "@pages/Forbidden";
import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { useAccessTokenConfig } from "@hooks/useAccessTokenConfig";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useAuthorizeForRedux } from "@hooks/useAuthorizeForRedux";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const { accounts, instance, inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const userHasRoles = (authorization.userRoles?.length ?? 0) > 0;
	//Trigger the auto msal login
	const { seleniumTokensInSessionStorage, seleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();
	// const { login, error, result } = useMsalAuthentication(InteractionType.Silent, {
	// 	scopes,
	// 	account: usingSeleniumFalcon?.usingSelenium ? usingSeleniumFalcon.account : undefined,
	// });
	const accountToUse = seleniumFalcon?.usingSelenium ? seleniumFalcon.account : undefined;
	const msalAuthenticated = useIsAuthenticated(accountToUse);
	const accessTokenConfig = useAccessTokenConfig(scopes, tenantId);
	const authorize = useAuthorizeForRedux();

	// useEffect(() => {
	// 	if (error instanceof InteractionRequiredAuthError) {
	// 		console.log("Msal accounts", accounts);
	// 		console.log("Silent token acquisition failed, redirecting to login");
	// 		console.error(error);
	// 		console.log("Selenium tokens in session storage:", seleniumTokensInSessionStorage);
	// 		console.log("Using Selenium Falcon:", seleniumFalcon);
	// 		// eslint-disable-next-line no-debugger
	// 		debugger;
	// 		login(InteractionType.Redirect, { scopes });
	// 	}
	// 	//Note: this bit of code will create an infinite loop to ms login if you have loaded a selenium token
	// 	// else if (error instanceof InteractionRequiredAuthError && authenticated) {
	// 	// 	login(InteractionType.Popup, { scopes, account: account });
	// 	// }
	// }, [accounts, error, login, seleniumTokensInSessionStorage, seleniumFalcon]);

	// return <AuthenticatedTemplate children={authorization.accessToken && userHasRoles ? <Outlet /> : <Loading open={true} />} />;

	// if (!authenticated) {
	// 	login(InteractionType.Redirect, { scopes });
	// }

	useEffect(() => {
		if (msalAuthenticated) {
			console.log("MSAL is authenticated");
		} else {
			console.log("MSAL is not authenticated");
		}
		console.log("Msal accounts", accounts);
		if (inProgress) {
			console.log("MSAL is in progress");
		}
		console.log("Selenium tokens in session storage:", seleniumTokensInSessionStorage);
		console.log("Using Selenium Falcon:", seleniumFalcon);
	}, [accounts, msalAuthenticated, seleniumTokensInSessionStorage, seleniumFalcon, inProgress]);

	//This should be equivalent to authenticated = useIsAuthenticated(account)
	// return <AuthenticatedTemplate children={showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />} />;
	const showAuthenticatedAndAuthorizedContent = useCallback(
		() => authorization.accessToken && userHasRoles,
		[authorization.accessToken, userHasRoles]
	);

	// useEffect(() => {
	// 	const acquireToken = async () => {
	// 		await instance.acquireTokenRedirect(accessTokenConfig(accounts[0]));
	// 	};
	// 	if (!msalAuthenticated && authorization.accessToken === null) {
	// 		acquireToken();
	// 	}
	// }, [accounts, instance, authorize, accessTokenConfig, msalAuthenticated, authorization.accessToken]);

	// if (msalAuthenticated && !showAuthenticatedAndAuthorizedContent()) {
	// 	return <Forbidden />;
	// } else if (msalAuthenticated && showAuthenticatedAndAuthorizedContent()) {
	// 	return <Outlet />;
	// }

	// return <Outlet />;

	if (!msalAuthenticated) {
		return (
			<MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
				<Loading open={true} />
			</MsalAuthenticationTemplate>
		);
	}

	return <>{showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />}</>;
}

export default ProtectedRoute;
