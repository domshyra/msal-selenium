import { ButtonPressEventNames, addButtonPressToSequence } from "@redux/slices/sandbox";

import { useAppDispatch } from "@redux/hooks";
import { useCallback } from "react";

/**
 * Custom hook to create an access token configuration for MSAL.
 * This is used to acquire tokens silently with the specified scopes and tenant ID.
 * @param scopes - The scopes for which the token is requested.
 * @param tenantId - The tenant ID for the authentication.
 * @returns A function that takes an AccountInfo object and returns a SilentRequest configuration.
 */
export function useAddButtonPressToSequence() {
	const dispatch = useAppDispatch();
	return useCallback(
		(button: ButtonPressEventNames) => {
			dispatch(addButtonPressToSequence(button));
		},
		[dispatch]
	);
}
