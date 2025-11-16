import { InteractionType } from "@azure/msal-browser";
import { MsalAuthenticationTemplate } from "@azure/msal-react";
import { PropsWithChildren } from "react";

/**
 * Wrapper for the MsalAuthenticationTemplate to be used in Selenium scenarios.
 * @see {@link https://azuread.github.io/microsoft-authentication-library-for-js/ref/modules/_azure_msal_react.html#MsalAuthenticationTemplate MsalAuthenticationTemplate Documentation}
 * @param param0
 * @returns
 */
const MsalSeleniumAuthenticationTemplate = ({ children }: PropsWithChildren) => {
	return <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>{children}</MsalAuthenticationTemplate>;
};
export default MsalSeleniumAuthenticationTemplate;
