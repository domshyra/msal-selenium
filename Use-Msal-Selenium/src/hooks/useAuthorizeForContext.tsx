import { AuthenticationResult, IdTokenClaims } from "@azure/msal-browser";

import { AuthorizationState } from "@_types/authorization";
import { setAuthorization } from "@reducers/msalSeleniumReducer";
import { useCallback } from "react";
import useMsalSeleniumDispatch from "./useMsalSeleniumDispatch";

/**
 * Custom hook to handle authorization logic.
 */
export function useAuthorizeForContext() {
	const dispatch = useMsalSeleniumDispatch();

	return useCallback(
		(auth: AuthenticationResult) => {
			const transformedAuth: AuthorizationState = {
				accessToken: auth.accessToken,
				expiresOn: JSON.stringify(auth.expiresOn),
				extExpiresOn: JSON.stringify(auth.extExpiresOn),
				fromCache: auth.fromCache,
				name: (auth.idTokenClaims as IdTokenClaims).name,
				scopes: auth.scopes,
				uniqueId: auth.uniqueId,
				username: auth.account.username,
				userRoles: (auth.idTokenClaims as IdTokenClaims).roles,
			};

			setAuthorization(dispatch, transformedAuth);
		},
		[dispatch]
	);
}
