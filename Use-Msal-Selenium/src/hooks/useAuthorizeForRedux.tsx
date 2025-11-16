import { AuthenticationResult, IdTokenClaims } from "@azure/msal-browser";

import { AuthorizationState } from "@_types/authorization";
import { setAuthorization } from "@redux/slices/msalSelenium";
import { useAppDispatch } from "@redux/hooks";
import { useCallback } from "react";

/**
 * Custom hook to handle authorization logic.
 */
export function useAuthorizeForRedux() {
	const dispatch = useAppDispatch();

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
				//TODO! figure out how to do app roles and such or make it extendable for that (issue #9)
			};

			dispatch(setAuthorization(transformedAuth));
		},
		[dispatch]
	);
}
