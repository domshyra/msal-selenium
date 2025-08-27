import { MsalAuthenticationTemplate, useIsAuthenticated, useMsal } from "@azure/msal-react";
import { useCallback, useEffect, useMemo } from "react";

import Forbidden from "@pages/Forbidden";
import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const { inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const initialized = useAppSelector((state) => state.authorization.msal.initialized);
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	//Trigger the auto msal login
	const { seleniumSessionStorage, seleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();
	// const { login, error, result } = useMsalAuthentication(InteractionType.Silent, {
	// 	scopes,
	// 	account: usingSeleniumFalcon?.usingSelenium ? usingSeleniumFalcon.account : undefined,
	// });
	const accountToUse = seleniumFalcon?.usingSelenium ? seleniumFalcon.account : undefined;
	const msalAuthenticated = useIsAuthenticated(accountToUse);
	// const seleniumAuthenticated = useIsAuthenticated(accountToUse);
	// const accessTokenConfig = useAccessTokenConfig(scopes, tenantId);
	// const authorize = useAuthorizeForRedux();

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
		if (inProgress) {
			console.log("MSAL is in progress is", inProgress);
		}
	}, [inProgress]);

	useEffect(() => {
		if (msalAuthenticated) {
			console.log("MSAL is authenticated");
		} else {
			console.log("MSAL is not authenticated");
		}
	}, [msalAuthenticated]);

	// useEffect(() => {
	// 	if (seleniumAuthenticated) {
	// 		console.log("Selenium MSAL is authenticated");
	// 	} else {
	// 		console.log("SeleniumMSAL is not authenticated");
	// 	}
	// }, [seleniumAuthenticated]);

	useEffect(() => {
		if (seleniumSessionStorage.tokensInSessionStorage) {
			console.log("Selenium tokens in session storage:", seleniumSessionStorage);
		}
		if (seleniumFalcon.usingSelenium) {
			console.log("Using Selenium Falcon:", seleniumFalcon);
		}
	}, [seleniumSessionStorage, seleniumFalcon]);

	//This should be equivalent to authenticated = useIsAuthenticated(account)
	// return <AuthenticatedTemplate children={showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />} />;
	const showAuthorizedContent = useCallback(() => authorization.accessToken && userHasRoles, [authorization.accessToken, userHasRoles]);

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

	// const isAuthenticated = msalAuthenticated || seleniumAuthenticated;

	// const isSeleniumAuthenticated = seleniumAuthenticated && seleniumFalcon.usingSelenium && !seleniumSessionStorage.tokensInSessionStorage;

	const AuthenticatedContent = useMemo(() => {
		// if msal is loading, or doing things show loading
		// if we have yet to set the user roles don't show forbidden too early
		if (inProgress !== "none" || userHasRoles === undefined) {
			return <Loading open={true} />;
		}
		if (showAuthorizedContent()) {
			return <Outlet />;
		}
		return <Forbidden />;
	}, [inProgress, showAuthorizedContent, userHasRoles]);

	// We want the auto redirect to work if the user is an interactive user and not a selenium user
	const userIsInteractive = !seleniumFalcon.usingSelenium && !seleniumSessionStorage.tokensInSessionStorage && initialized;
	if (userIsInteractive && !msalAuthenticated) {
		return <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>{AuthenticatedContent}</MsalAuthenticationTemplate>;
	}

	if (msalAuthenticated) {
		return AuthenticatedContent;
	}
	//TODO: having the template break selenium... so lets fix that so that it can only be rendered when a real user is in the application
	// else if (!msalAuthenticated && !isSeleniumAuthenticated) {
	// 	return <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}></MsalAuthenticationTemplate>;
	// }

	return (
		<>
			<div>
				<h3>Debug Vars</h3>
				<ul>
					<li>inProgress: {String(inProgress)}</li>
					<li>authorization: {JSON.stringify(authorization)}</li>
					<li>initialized: {String(initialized)}</li>
					<li>userHasRoles: {String(userHasRoles)}</li>
					<li>seleniumSessionStorage: {JSON.stringify(seleniumSessionStorage)}</li>
					<li>seleniumFalcon: {JSON.stringify(seleniumFalcon)}</li>
					<li>accountToUse: {JSON.stringify(accountToUse)}</li>
					<li>msalAuthenticated: {String(msalAuthenticated)}</li>
					{/* <li>seleniumAuthenticated: {String(seleniumAuthenticated)}</li> */}
					<li>userIsInteractive: {String(userIsInteractive)}</li>
				</ul>
			</div>
		</>
	);

	// return (
	// 	// <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
	// 	<div>USING MSAL TEMPLATE</div>
	// 	// </MsalAuthenticationTemplate>
	// );
}

export default ProtectedRoute;
