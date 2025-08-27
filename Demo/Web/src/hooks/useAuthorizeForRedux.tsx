import { AuthenticationResult, IdTokenClaims } from "@azure/msal-browser";

import { AuthorizationState } from "@_types/authorization";
import { setAuthorization } from "@redux/slices/authorization";
import { useAppDispatch } from "@redux/hooks";
import { useCallback } from "react";

/**
 * Custom hook to handle authorization logic in redux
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
			};

			dispatch(setAuthorization(transformedAuth));
		},
		[dispatch]
	);
}
