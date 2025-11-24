import MsalSeleniumContext from "@context/msalSeleniumContext";
import React from "react";

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MSAL state from MsalSeleniumState.
 */
const useSelectorMsal = () => React.useContext(MsalSeleniumContext).state.msal;

export default useSelectorMsal;
