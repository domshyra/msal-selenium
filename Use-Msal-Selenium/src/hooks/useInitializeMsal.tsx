import { setMsalFailedToInitialize, setMsalInitialized } from "@redux/slices/msalSelenium";
import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { useCallback, useEffect } from "react";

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
	const setMsalFailedToInitializeCallback = useCallback(() => dispatch(setMsalFailedToInitialize()), [dispatch]);
	const initialized = useAppSelector((state) => state.msalSelenium.msal.initialized);

	// Initialize MSAL instance
	useEffect(() => {
		const initializeMsal = async () => {
			try {
				await instance.initialize();
				setMsalInitializedCallback(true);
			} catch (error) {
				console.error("MSAL initialization failed:", error);
				//TODO! track this to the logger some how
				setMsalFailedToInitializeCallback();
			}
		};
		if (!initialized) {
			// Only initialize if MSAL is not already initialized
			initializeMsal();
		}
	}, [instance, setMsalInitializedCallback, initialized, setMsalFailedToInitializeCallback]);

	return initialized;
};

export default useInitializeMsal;
