import { setMsalFailedToInitialize, setMsalInitialized } from "@reducers/msalSeleniumReducer";
import { useCallback, useEffect } from "react";

import useMsalSeleniumConfiguration from "./useMsalSeleniumConfiguration";
import useMsalSeleniumDispatch from "./useMsalSeleniumDispatch";
import useSelectorMsal from "./useSelectorMsal";

//!TODO I think msal has this as it's own hook and should use that instead of redefining it. later problem
/**
 * Custom hook to initialize MSAL.
 * @returns A boolean indicating if MSAL is initialized.
 */
const useInitializeMsal = () => {
	const { instance } = useMsalSeleniumConfiguration();
	const dispatch = useMsalSeleniumDispatch();
	const setMsalInitializedCallback = useCallback((value: boolean) => setMsalInitialized(dispatch, value), [dispatch]);
	const setMsalFailedToInitializeCallback = useCallback(() => setMsalFailedToInitialize(dispatch), [dispatch]);
	const initialized = useSelectorMsal().initialized;

	// Initialize MSAL instance
	useEffect(() => {
		const initializeMsal = async () => {
			try {
				await instance.initialize();
				setMsalInitializedCallback(true);
			} catch (error) {
				console.error("MSAL initialization failed:", error);
				console.error(JSON.stringify(instance));
				console.error(JSON.stringify(instance.getConfiguration()));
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
