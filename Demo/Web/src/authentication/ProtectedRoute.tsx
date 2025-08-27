import { MsalAuthenticationTemplate, useIsAuthenticated, useMsal } from "@azure/msal-react";
import { useCallback, useMemo } from "react";

import Forbidden from "@pages/Forbidden";
import { InteractionType } from "@azure/msal-browser";
import Loading from "@fragments/widgets/Loading";
import { Outlet } from "react-router-dom";
import { isLocal } from "@tools/env";
import { useAppSelector } from "@redux/hooks";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";

function ProtectedRoute() {
	useAuthentication();
	const { inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const initialized = useAppSelector((state) => state.authorization.msal.initialized);
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	const { seleniumSessionStorage, seleniumFalcon } = useCheckForSeleniumTokensInSessionStorage();
	const accountToUse = seleniumFalcon?.usingSelenium ? seleniumFalcon.account : undefined;
	const msalAuthenticated = useIsAuthenticated(accountToUse);

	const showAuthorizedContent = useCallback(() => authorization.accessToken && userHasRoles, [authorization.accessToken, userHasRoles]);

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

	if (isLocal()) {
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
	}

	return <Loading open={true} />;
}

export default ProtectedRoute;
