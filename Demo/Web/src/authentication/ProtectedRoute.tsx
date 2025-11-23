import { Configuration, InteractionType } from "@azure/msal-browser";
import { MsalAuthenticationTemplate, useMsal } from "@azure/msal-react";
import { msalConfig, scopes, tenantId } from "./msalConfig";
// import { useAuthentication, useCheckForSeleniumTokensInSessionStorage } from "msal-selenium";
import { useCallback, useMemo } from "react";

import Forbidden from "@pages/Forbidden";
import Loading from "@fragments/widgets/Loading";
import LocalDebugging from "./LocalDebuggin";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "@redux/hooks";

function ProtectedRoute() {
	useAuthentication(msalConfig, tenantId, scopes);
	const { inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const initialized = useAppSelector((state) => state.authorization.msal.initialized);
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	const { renderForMsalSelenium, renderMsalTemplateSection } = useCheckForSeleniumTokensInSessionStorage();

	const showAuthorizedContent = useCallback(() => authorization.accessToken && userHasRoles, [authorization.accessToken, userHasRoles]);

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
		return <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>{AuthenticatedContent}</MsalAuthenticationTemplate>;
	}

	if (renderForMsalSelenium) {
		return AuthenticatedContent;
	}

	return <LocalDebugging />;
}

export default ProtectedRoute;
function useAuthentication(msalConfig: Configuration, tenantId: any, scopes: string[]) {
	throw new Error("Function not implemented.");
}

function useCheckForSeleniumTokensInSessionStorage(): { renderForMsalSelenium: any; renderMsalTemplateSection: any } {
	throw new Error("Function not implemented.");
}
