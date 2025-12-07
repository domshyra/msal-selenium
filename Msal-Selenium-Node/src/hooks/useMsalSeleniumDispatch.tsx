import MsalSeleniumContext from "@context/MsalSeleniumContext";
import { useContext } from "react";

/**
 * Custom hook to retrieve the dispatch function from MsalSeleniumContext.
 * @returns The dispatch function from MsalSeleniumContext.
 */
const useMsalSeleniumDispatch = () => {
	const { dispatch } = useContext(MsalSeleniumContext);

	if (!dispatch) {
		console.error("MsalSeleniumContext dispatch is undefined", MsalSeleniumContext);
		throw new Error("useMsalSeleniumDispatch must be used within a MsalSeleniumProvider");
	}

	return dispatch;
};

export default useMsalSeleniumDispatch;
