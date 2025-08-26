import { AuthenticatedTemplate, useMsal, useMsalAuthentication } from "@azure/msal-react";
import { InteractionRequiredAuthError, InteractionType } from "@azure/msal-browser";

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
	const { login, error } = useMsalAuthentication(InteractionType.Redirect, { scopes }, account);

	useEffect(() => {
		if (error instanceof InteractionRequiredAuthError) {
			login(InteractionType.Popup, { scopes: scopes });
		}
	}, [error, login]);

	return <AuthenticatedTemplate children={authorization.accessToken && userHasRoles ? <Outlet /> : <Loading open={true} />} />;
}

export default ProtectedRoute;
