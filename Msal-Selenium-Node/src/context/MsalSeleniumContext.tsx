import { MsalSeleniumReducerAction, initialState } from "@reducers/msalSeleniumReducer";
import React, { createContext } from "react";

import { MsalSeleniumState } from "@_types/authorization";

const MsalSeleniumContext = createContext<{
	state: MsalSeleniumState;
	dispatch: React.Dispatch<MsalSeleniumReducerAction>;
}>({
	state: initialState,
	dispatch: () => null,
});

export default MsalSeleniumContext;
