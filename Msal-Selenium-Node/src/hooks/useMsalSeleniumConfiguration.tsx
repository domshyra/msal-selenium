import { MsalSeleniumConfiguration } from "@_types/authorization";
import MsalSeleniumContext from "@context/msalSeleniumContext";
import React from "react";

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MsalSeleniumConfiguration state from MsalSeleniumContext.
 */
const useMsalSeleniumConfiguration = (): MsalSeleniumConfiguration => React.useContext(MsalSeleniumContext).state.msalSeleniumConfiguration;

export default useMsalSeleniumConfiguration;
