import {
	AuthenticatedTemplate,
	MsalAuthenticationTemplate,
	UnauthenticatedTemplate,
	useIsAuthenticated,
	useMsal,
	useMsalAuthentication,
} from "@azure/msal-react";
import { InteractionRequiredAuthError, InteractionType } from "@azure/msal-browser";

import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { scopes } from "./msalConfig";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";
import { useEffect } from "react";

function ProtectedRoute() {
	useAuthentication();
	const { accounts } = useMsal();
	const account = accounts[0];
	const isAuthenticated = useIsAuthenticated(account);
	const homeAccountId = account?.homeAccountId;
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const accessToken = authorization.accessToken;
	const isUsingSelenium = useAppSelector((state) => state.authorization.msal.usingSelenium);
	const sel = useCheckForSeleniumTokensInSessionStorage();
	// const { login, result, error } = useMsalAuthentication(InteractionType.Silent);

	useEffect(() => {
		console.log("Check selenium token is: ", sel());
		console.log("account:", account);
		console.log("account.homeAccountId:", homeAccountId);
		console.log("isAuthenticated:", isAuthenticated);
		console.log("authorization:", authorization);
		console.log("accessToken:", accessToken);
		console.log("isUsingSelenium:", isUsingSelenium);
	}, [sel, account, isAuthenticated, authorization, accessToken, isUsingSelenium, homeAccountId]);

	// useEffect(() => {
	// 	if (error instanceof InteractionRequiredAuthError) {
	// 		login(InteractionType.Popup, { scopes: scopes });
	// 	}
	// }, [error, login]);

	// // //Silent should fall back to redirect
	// // return (
	// // 	<MsalAuthenticationTemplate
	// // 		interactionType={InteractionType.Silent}
	// // 		localAccountId={account?.localAccountId}
	// // 		homeAccountId={account?.homeAccountId}
	// // 		username={account?.username}
	// // 	>
	// // 		{isAuthenticated && authorization.accessToken !== null ? <Outlet /> : <Loading open={true} />}
	// // 	</MsalAuthenticationTemplate>
	// // );

	return (
		<>
			<AuthenticatedTemplate>
				{authorization.accessToken && (authorization.userRoles?.length ?? 0) > 0 ? <Outlet /> : <Loading open={true} />}
			</AuthenticatedTemplate>
			<MsalAuthenticationTemplate
				interactionType={InteractionType.Redirect}
				localAccountId={account?.localAccountId}
				homeAccountId={account?.homeAccountId}
				username={account?.username}
			></MsalAuthenticationTemplate>
		</>
	);
}

export default ProtectedRoute;
