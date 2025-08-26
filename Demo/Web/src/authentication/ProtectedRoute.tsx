import { MsalAuthenticationTemplate, useIsAuthenticated, useMsal } from "@azure/msal-react";

import Forbidden from "@pages/Forbidden";
import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";
import { useEffect } from "react";

function ProtectedRoute() {
	useAuthentication();
	const { inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	//Trigger the auto msal login
	const { seleniumSessionStorage, seleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();
	// const { login, error, result } = useMsalAuthentication(InteractionType.Silent, {
	// 	scopes,
	// 	account: usingSeleniumFalcon?.usingSelenium ? usingSeleniumFalcon.account : undefined,
	// });
	const accountToUse = seleniumFalcon?.usingSelenium ? seleniumFalcon.account : undefined;
	const msalAuthenticated = useIsAuthenticated();
	const seleniumAuthenticated = useIsAuthenticated(accountToUse);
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

	useEffect(() => {
		if (seleniumAuthenticated) {
			console.log("Selenium MSAL is authenticated");
		} else {
			console.log("SeleniumMSAL is not authenticated");
		}
	}, [seleniumAuthenticated]);

	useEffect(() => {
		console.log("Selenium tokens in session storage:", seleniumSessionStorage);
		console.log("Using Selenium Falcon:", seleniumFalcon);
	}, [seleniumSessionStorage, seleniumFalcon]);

	//This should be equivalent to authenticated = useIsAuthenticated(account)
	// return <AuthenticatedTemplate children={showAuthenticatedAndAuthorizedContent() ? <Outlet /> : <Forbidden />} />;
	// const showAuthenticatedAndAuthorizedContent = useCallback(
	// 	() => authorization.accessToken && userHasRoles,
	// 	[authorization.accessToken, userHasRoles]
	// );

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

	if (inProgress !== "none") {
		return <Loading open={true} />;
	}

	// if (!msalAuthenticated) {
	// 	return (
	// 		<MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
	// 			<Loading open={true} />
	// 		</MsalAuthenticationTemplate>
	// 	);
	// } else if (authorization.accessToken === null || userHasRoles === undefined) {
	// 	return <Loading open={true} />;
	// } else if (authorization.accessToken && userHasRoles === false) {
	// 	return <Forbidden />;
	// }

	// return <Outlet />;

	//Note: this is written backwards so that MsalAuthenticationTemplate ins't rendered, it will cause a redirect loop for selenium if it's first

	const authed = msalAuthenticated || seleniumAuthenticated;

	if (authed && (authorization.accessToken === null || userHasRoles === undefined)) {
		return <Loading open={true} />;
	} else if (authed && authorization.accessToken && userHasRoles === false) {
		return <Forbidden />;
	} else if (authed && authorization.accessToken && userHasRoles) {
		return <Outlet />;
	} else {
		return (
			<MsalAuthenticationTemplate
				interactionType={InteractionType.Redirect}
				authenticationRequest={accountToUse ? { account: accountToUse } : undefined}
			>
				<Loading open={true} />
			</MsalAuthenticationTemplate>
		);
	}


}

export default ProtectedRoute;
