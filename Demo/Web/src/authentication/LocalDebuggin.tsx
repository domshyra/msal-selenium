import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import React from "react";
import { isLocal } from "@tools/env";
import { useAppSelector } from "@redux/hooks";

// import { useCheckForSeleniumTokensInSessionStorage } from "msal-selenium";

const LocalDebugging: React.FC = () => {
	const { inProgress } = useMsal();
	const authorization = useAppSelector((state) => state.authorization.authorization);
	const initialized = useAppSelector((state) => state.authorization.msal.initialized);
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	const { renderForMsalSelenium, renderMsalTemplateSection, userIsInteractive, seleniumAccount, accountToUse } =
		useCheckForSeleniumTokensInSessionStorage();
	const msalAuthenticated = useIsAuthenticated(accountToUse);

	const authorizationObjectIsValid = authorization.accessToken != null && authorization.accessToken !== undefined;
	if (isLocal()) {
		return (
			<>
				<div>
					<h3>Debug Vars</h3>
					<ul>
						<li>
							inProgress: <span style={{ color: inProgress === "none" ? "green" : "red" }}>{String(inProgress)}</span>
						</li>
						<li>
							authorization:{" "}
							<span style={{ color: authorizationObjectIsValid ? "green" : "red" }}>{JSON.stringify(authorization)}</span>
						</li>
						<li>
							renderForMsalSelenium:{" "}
							<span style={{ color: renderForMsalSelenium || renderMsalTemplateSection ? "green" : "red" }}>
								{JSON.stringify(renderForMsalSelenium)}
							</span>
						</li>
						<li>
							renderMsalTemplateSection:{" "}
							<span style={{ color: renderForMsalSelenium || renderMsalTemplateSection ? "green" : "red" }}>
								{JSON.stringify(renderMsalTemplateSection)}
							</span>
						</li>
						<li>
							initialized: <span style={{ color: initialized ? "green" : "red" }}>{String(initialized)}</span>
						</li>
						<li>userRoles: {String(authorization?.userRoles)}</li>
						<li>
							userHasRoles: <span style={{ color: userHasRoles ? "green" : "red" }}>{String(userHasRoles)}</span>
						</li>
						<li>
							seleniumAccount:{" "}
							<span style={{ color: JSON.stringify(seleniumAccount).length > 0 ? "green" : "red" }}>
								{JSON.stringify(seleniumAccount)}
							</span>
						</li>
						<li>
							accountToUse:{" "}
							<span style={{ color: JSON.stringify(seleniumAccount).length > 0 ? "green" : "red" }}>
								{JSON.stringify(accountToUse)}
							</span>
						</li>
						<li>
							msalAuthenticated: <span style={{ color: msalAuthenticated ? "green" : "red" }}>{String(msalAuthenticated)}</span>
						</li>
						<li>
							userIsInteractive:{" "}
							<span style={{ color: userIsInteractive || (msalAuthenticated && !userIsInteractive) ? "green" : "red" }}>
								{String(userIsInteractive)}
							</span>
						</li>
					</ul>
				</div>
			</>
		);
	}
};

export default LocalDebugging;

function useCheckForSeleniumTokensInSessionStorage(): {
	renderForMsalSelenium: any;
	renderMsalTemplateSection: any;
	userIsInteractive: any;
	seleniumAccount: any;
	accountToUse: any;
} {
	throw new Error("Function not implemented.");
}

