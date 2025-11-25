import { PropsWithChildren, useEffect, useReducer } from "react";
import msalSeleniumReducer, { initialState, setConfigurationAction } from "./reducers/msalSeleniumReducer";

import { MsalProvider } from "@azure/msal-react";
import { MsalSeleniumConfiguration } from "@_types/authorization";
import MsalSeleniumContext from "@context/msalSeleniumContext";

//TODO! export htose is a better way as to not redefine the types each time

// #region hooks

export { default as useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";
export { default as useHandleMsalSeleniumLogout } from "@hooks/useHandleMsalSeleniumLogout";
export { default as useMsalSelenium } from "@hooks/useMsalSelenium";
export { default as useMsalSeleniumAuthentication } from "@hooks/useMsalSeleniumAuthentication";
// #endregion

// #region utils
export { loginWithBearerToken } from "@authentication/authorization";

// #endregion
export type MsalSeleniumProviderProps = PropsWithChildren<{
	configuration: MsalSeleniumConfiguration;
}>;

// #region provider and context
export const MsalSeleniumProvider = ({ configuration, children }: MsalSeleniumProviderProps) => {
	const [state, dispatch] = useReducer(msalSeleniumReducer, initialState);

	useEffect(() => {
		if (configuration) {
			dispatch({ type: setConfigurationAction, payload: configuration });
		}
	}, [configuration]);

	return (
		<MsalProvider instance={configuration.instance}>
			<MsalSeleniumContext.Provider value={{ state, dispatch }}>{children}</MsalSeleniumContext.Provider>
		</MsalProvider>
	);
};
//TODO! figure out how to do the whole thing like this but get the jsdocs working for the types
export { default as useSelectorAuthentication } from "@hooks/useSelectorAuthentication";
export { default as useSelectorMsal } from "@hooks/useSelectorMsal";

//#endregion
