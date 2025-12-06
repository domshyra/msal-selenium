import React from "react";
import { isLocal } from "@tools/env";
import useCheckForSeleniumTokensInSessionStorage from "@hooks/useCheckForSeleniumTokensInSessionStore";
import useMsalSeleniumAuthentication from "@hooks/useMsalSeleniumAuthentication";
import useSelectorAuthentication from "@hooks/useSelectorAuthentication";
import useSelectorMsal from "@hooks/useSelectorMsal";

const LocalDebugging: React.FC = () => {
	const authorization = useSelectorAuthentication();
	const initialized = useSelectorMsal().initialized;
	const userHasRoles: boolean | undefined = authorization?.userRoles ? authorization.userRoles.length > 0 : undefined;
	const { renderForMsalSelenium, renderMsalTemplateSection, userIsInteractive, seleniumAccount, accountToUse } =
		useCheckForSeleniumTokensInSessionStorage();
	const { isMsalAuthenticated, accounts, inProgress } = useMsalSeleniumAuthentication();

	const authorizationObjectIsValid = authorization.accessToken != null && authorization.accessToken !== undefined;
	const userIsString = userIsInteractive
		? "User is interactive"
		: !userIsInteractive
			? "msal-selenium authenticated"
			: authorization.accessToken
				? "user used login js method"
				: "No interactive user";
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
							<span style={{ color: authorizationObjectIsValid ? "green" : "red", wordBreak: "break-word" }}>
								{JSON.stringify(authorization)}
							</span>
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
							isMsalAuthenticated: <span style={{ color: isMsalAuthenticated ? "green" : "red" }}>{String(isMsalAuthenticated)}</span>
						</li>
						<li>
							account from msal:{" "}
							<span style={{ color: accounts && accounts[0] ? "green" : "red" }}>
								{JSON.stringify(accounts && accounts[0] ? accounts[0] : "")}
							</span>
						</li>
						<li>
							access token:{" "}
							<span style={{ color: authorization?.accessToken ? "green" : "red" }}>
								{String((authorization?.accessToken ?? "").length > 0)}
							</span>
						</li>
						<li>
							userIsInteractive: <span style={{ color: userIsString !== "No interactive user" ? "green" : "red" }}>{userIsString}</span>
						</li>
					</ul>
				</div>
			</>
		);
	}
};

export default LocalDebugging;
