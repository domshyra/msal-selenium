import { MsalAuthenticationTemplate, useIsAuthenticated } from "@azure/msal-react";

import { InteractionType } from "@azure/msal-browser";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute(LoadingComponent: React.ComponentType) {
	useAuthentication();
	const isAuthenticated = useIsAuthenticated();
	const accessToken = useAppSelector((state) => state.msalSelenium.authorization.accessToken);

	// This function seems like it shouldn't be necessary, but it is used to determine if we are running in a Selenium test environment
	// The assumption is that InteractionType.Redirect should be fine because we are calling `await instance.acquireTokenSilent(accessTokenConfig(externalTokenResult.account));`
	const seleniumRunner = useCheckForSeleniumTokensInSessionStorage();

	return (
		<MsalAuthenticationTemplate interactionType={seleniumRunner() ? InteractionType.Silent : InteractionType.Redirect}>
			{isAuthenticated && accessToken !== null ? <Outlet /> : <LoadingComponent />}
		</MsalAuthenticationTemplate>
	);
}

export default ProtectedRoute;
