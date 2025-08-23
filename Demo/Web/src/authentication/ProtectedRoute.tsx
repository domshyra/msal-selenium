import { MsalAuthenticationTemplate, useIsAuthenticated } from "@azure/msal-react";

import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { checkForSeleniumTokensInSessionStorage } from "./authorization";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCallback } from "react";

function ProtectedRoute() {
	useAuthentication();
	const isAuthenticated = useIsAuthenticated();
	const authorization = useAppSelector((state) => state.authorization);

	// This function seems like it shouldn't be necessary, but it is used to determine if we are running in a Selenium test environment
	// The assumption is that InteractionType.Redirect should be fine because we are calling `await instance.acquireTokenSilent(accessTokenConfig(externalTokenResult.account));`
	const seleniumRunner = useCallback(() => {
		return checkForSeleniumTokensInSessionStorage();
	}, []);

	return (
		<MsalAuthenticationTemplate interactionType={seleniumRunner() ? InteractionType.Silent : InteractionType.Redirect}>
			{isAuthenticated && authorization.accessToken !== null ? <Outlet /> : <Loading open={true} />}
		</MsalAuthenticationTemplate>
	);
}

export default ProtectedRoute;
