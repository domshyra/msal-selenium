import { loginWithBearerToken } from "@authentication/authorization";
import useAuthentication from "@hooks/useAuthentication";
import { useCheckForSeleniumTokensInSessionStorage } from "@hooks/useCheckForSeleniumTokensInSessionStore";
import useHandleMsalSeleniumLogout from "@hooks/useHandleMsalSeleniumLogout";
import { useMsalSelenium } from "@hooks/useMsalSelenium";

export default useMsalSelenium;
export { useAuthentication, useCheckForSeleniumTokensInSessionStorage, useHandleMsalSeleniumLogout, loginWithBearerToken };
