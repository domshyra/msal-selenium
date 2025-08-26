import { InteractionRequiredAuthError, InteractionType } from "@azure/msal-browser";
import { useIsAuthenticated, useMsal, useMsalAuthentication } from "@azure/msal-react";

import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { scopes } from "./msalConfig";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useEffect } from "react";

function ProtectedRoute() {
	useAuthentication();
	const { accounts } = useMsal();
	const account = accounts[0];
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const userHasRoles = (authorization.userRoles?.length ?? 0) > 0;
	//Trigger the auto msal login
	const { login, error, result } = useMsalAuthentication(InteractionType.Silent, { scopes }, account);
	const authenticated = useIsAuthenticated();

	useEffect(() => {
		if (error instanceof InteractionRequiredAuthError) {
			login(InteractionType.Popup, { scopes: scopes });
		}
	}, [error, login]);

	useEffect(() => {
		if (result) {
			console.log("Login successful");
		}
	}, [result]);

	// return <AuthenticatedTemplate children={authorization.accessToken && userHasRoles ? <Outlet /> : <Loading open={true} />} />;

	const showAuthenticatedAndAuthorizedContent = authenticated && authorization.accessToken && userHasRoles;

	if (!showAuthenticatedAndAuthorizedContent) {
		return <Loading open={true} />;
	}

	return <Outlet />;
}

export default ProtectedRoute;
