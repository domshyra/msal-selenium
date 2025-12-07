import MsalSeleniumContext from "@context/MsalSeleniumContext";
import { MsalState } from "@_types/authorization";
import React from "react";

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MSAL state from MsalSeleniumState.
 */
const useSelectorMsal = (): MsalState => React.useContext(MsalSeleniumContext).state.msal;

export default useSelectorMsal;
