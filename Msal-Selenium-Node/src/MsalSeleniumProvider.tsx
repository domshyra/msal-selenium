import { PropsWithChildren, useEffect, useReducer } from "react";
import msalSeleniumReducer, { initialState, setConfigurationAction } from "./reducers/msalSeleniumReducer";

import { MsalProvider } from "@azure/msal-react";
import { MsalSeleniumConfiguration } from "@_types/authorization";
import MsalSeleniumContext from "@context/MsalSeleniumContext";

export type MsalSeleniumProviderProps = PropsWithChildren<{
	configuration: MsalSeleniumConfiguration;
}>;
/**
 * MsalSeleniumProvider component that provides MSAL context to its children.
 * @returns JSX.Element This right now wraps the MsalProvider from @azure/msal-react and provides the MsalSeleniumContext to its children.
 */
const MsalSeleniumProvider = ({ configuration, children }: MsalSeleniumProviderProps) => {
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

export default MsalSeleniumProvider;
