import { MsalAuthenticationTemplate, useIsAuthenticated } from "@azure/msal-react";

import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const isAuthenticated = useIsAuthenticated();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const sel = useCheckForSeleniumTokensInSessionStorage();

	return (
		<MsalAuthenticationTemplate interactionType={sel() ? InteractionType.Silent : InteractionType.Redirect}>
			{isAuthenticated && authorization.accessToken !== null ? <Outlet /> : <Loading open={true} />}
		</MsalAuthenticationTemplate>
	);
}

export default ProtectedRoute;
