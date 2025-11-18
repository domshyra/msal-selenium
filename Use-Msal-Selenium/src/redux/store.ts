import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { MsalSeleniumState } from "@_types/authorization";
import msalSelenium from "./slices/msalSelenium";

// Create the root reducer separately so we can extract the RootState type
const rootReducer = combineReducers({
	msalSelenium,
});

const setupStore = (preloadedState?: { msalSelenium: MsalSeleniumState } | undefined) => {
	return configureStore({
		reducer: rootReducer,
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(),
		preloadedState,
	});
};

export type MsalRootState = ReturnType<typeof rootReducer>;

export default setupStore;
