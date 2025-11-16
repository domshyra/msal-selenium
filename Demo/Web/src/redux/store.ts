import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { accountApi } from "./services/accountApi";
import authorization from "./slices/authorization";
import connectionStatus from "./slices/connectionStatus";
import sandbox from "./slices/sandbox";
import snackbar from "./slices/snackbar";
import themeMode from "./slices/themeMode";

// Create the root reducer separately so we can extract the RootState type
const rootReducer = combineReducers({
	snackbar,
	connectionStatus,
	themeMode,
	authorization,
	sandbox,
	[accountApi.reducerPath]: accountApi.reducer,
});

const setupStore = (preloadedState: any) => {
	return configureStore({
		reducer: rootReducer,
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(accountApi.middleware),
		preloadedState,
	});
};

export default setupStore;
