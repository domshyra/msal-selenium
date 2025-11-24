import MsalSeleniumContext from "@context/msalSeleniumContext";
import { useContext } from "react";

const useMsalSeleniumDispatch = () => {
	const { dispatch } = useContext(MsalSeleniumContext);

	if (!dispatch) {
		console.error("MsalSeleniumContext dispatch is undefined", MsalSeleniumContext);
		throw new Error("useMsalSeleniumDispatch must be used within a MsalSeleniumProvider");
	}

	return dispatch;
};

export default useMsalSeleniumDispatch;
