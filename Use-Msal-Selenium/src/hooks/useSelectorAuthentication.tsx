import MsalSeleniumContext from "@context/msalSeleniumContext";
import React from "react";

/**
 * Custom hook to retrieve the authentication piece from MsalSeleniumContext.
 * @returns The authentication state from MsalSeleniumState.
 */
const useSelectorAuthentication = () => React.useContext(MsalSeleniumContext).state.authorization;

export default useSelectorAuthentication;
