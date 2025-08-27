import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { useCallback, useEffect } from "react";

import { setMsalInitialized } from "@redux/slices/authorization";
import { useMsal } from "@azure/msal-react";

//!TODO I think msal has this as it's own hook and should use that instead of redefining it. later problem
/**
 * Custom hook to initialize MSAL.
 * @returns A boolean indicating if MSAL is initialized.
 */
const useInitializeMsal = () => {
	const { instance } = useMsal();
	const dispatch = useAppDispatch();
	const setMsalInitializedCallback = useCallback((value: boolean) => dispatch(setMsalInitialized(value)), [dispatch]);
	const initialized = useAppSelector((state) => state.authorization.msal.initialized);

	// Initialize MSAL instance
	useEffect(() => {
		const initializeMsal = async () => {
			await instance.initialize();
			setMsalInitializedCallback(true);
		};
		if (!initialized) {
			// Only initialize if MSAL is not already initialized
			initializeMsal();
		}
	}, [instance, setMsalInitializedCallback, initialized]);

	return initialized;
};

export default useInitializeMsal;
