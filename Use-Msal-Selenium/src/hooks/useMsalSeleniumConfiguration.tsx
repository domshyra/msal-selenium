import MsalSeleniumContext from "@context/msalSeleniumContext";
import React from "react";

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MSAL state from MsalSeleniumState.
 */
const useMsalSeleniumConfiguration = () => React.useContext(MsalSeleniumContext).state.msalSeleniumConfiguration;

export default useMsalSeleniumConfiguration;
