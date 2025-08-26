import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { useCallback, useEffect } from "react";

import { setMsalInitialized } from "@redux/slices/authorization";
import { useMsal } from "@azure/msal-react";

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
