import { useCallback, useMemo } from "react";

import Forbidden from "@pages/Forbidden";
import Loading from "@fragments/widgets/Loading";
import LocalDebugging from "./LocalDebuggin";
import MsalSeleniumAuthenticationTemplate from "src/MsalSeleniumAuthenticationTemplate";
import { Outlet } from "react-router-dom";
import useCheckForSeleniumTokensInSessionStorage from "@hooks/useCheckForSeleniumTokensInSessionStore";
import useMsalSeleniumAuthentication from "@hooks/useMsalSeleniumAuthentication";
import useSelectorAuthentication from "@hooks/useSelectorAuthentication";
import useSelectorMsal from "@hooks/useSelectorMsal";

function ProtectedRoute() {
	const { inProgress, isMsalAuthenticated } = useMsalSeleniumAuthentication();
	const authorization = useSelectorAuthentication();
	const { initialized } = useSelectorMsal();
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	const { renderForMsalSelenium, renderMsalTemplateSection } = useCheckForSeleniumTokensInSessionStorage();

	const showAuthorizedContent = useCallback(
		() => authorization.accessToken && userHasRoles && isMsalAuthenticated,
		[authorization.accessToken, userHasRoles, isMsalAuthenticated]
	);

	const AuthenticatedContent = useMemo(() => {
		// if msal is loading, or doing things show loading
		// if we have yet to set the user roles don't show forbidden too early
		if (inProgress !== "none" || !initialized) {
			return <Loading open={true} />;
		}
		if (showAuthorizedContent()) {
			return (
				<>
					<Outlet />
					<LocalDebugging />
				</>
			);
		}
		return <Forbidden />;
	}, [inProgress, initialized, showAuthorizedContent]);

	// We want the auto redirect to work if the user is an interactive user and not a selenium user
	if (renderMsalTemplateSection) {
		return <MsalSeleniumAuthenticationTemplate>{AuthenticatedContent}</MsalSeleniumAuthenticationTemplate>;
	}

	if (renderForMsalSelenium) {
		return AuthenticatedContent;
	}

	return <LocalDebugging />;
}

export default ProtectedRoute;
