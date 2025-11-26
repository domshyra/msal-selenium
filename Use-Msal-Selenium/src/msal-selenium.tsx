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
//TODO! figure out how to do the whole thing like this but get the jsdocs working for the types
export { default as useSelectorAuthentication } from "@hooks/useSelectorAuthentication";
export { default as useSelectorMsal } from "@hooks/useSelectorMsal";
//TODO! export these separate later
export { default as MsalSeleniumProvider } from "./MsalSeleniumProvider";
export { default as MsalSeleniumAuthenticationTemplate } from "./MsalSeleniumAuthenticationTemplate";
//#endregion
