import { AccountInfo, SilentRequest } from "@azure/msal-browser";

import { buildTenantProfile } from "@authentication/authorization";
import { useCallback } from "react";
import useMsalSeleniumConfiguration from "./useMsalSeleniumConfiguration";

/**
 * Custom hook to create an access token configuration for MSAL.
 * This is used to acquire tokens silently with the specified scopes and tenant ID.
 * @param tenantId - The tenant Id for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @returns A function that takes an AccountInfo object and returns a SilentRequest configuration.
 */
export function useAccessTokenConfig() {
	const { tenantId, scopes } = useMsalSeleniumConfiguration();
	return useCallback(
		(account: AccountInfo) => {
			return {
				scopes: scopes,
				account: {
					...account, // Use the first account if available
					username: account.username,
					tenantProfiles: buildTenantProfile(tenantId, account.localAccountId, account.name!, account.username), // Build tenant profile for the account
				},
			} as SilentRequest;
		},
		[scopes, tenantId]
	);
}
