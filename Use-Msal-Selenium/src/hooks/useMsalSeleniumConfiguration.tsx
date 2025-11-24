import { MsalSeleniumConfiguration } from "@_types/authorization";
import MsalSeleniumContext from "@context/msalSeleniumContext";
import React from "react";

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MSAL state from MsalSeleniumState.
 */
const useMsalSeleniumConfiguration = (): MsalSeleniumConfiguration => {
	const context = React.useContext(MsalSeleniumContext);
	if (!context || !context.state.msalSeleniumConfiguration) {
		throw new Error("MsalSeleniumContext is not properly initialized.");
	}
	return context.state.msalSeleniumConfiguration;
};

export default useMsalSeleniumConfiguration;
