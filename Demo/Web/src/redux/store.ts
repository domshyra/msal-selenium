import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistReducer } from "redux-persist";
import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { accountApi } from "./services/accountApi";
import authorization from "./slices/authorization";
import connectionStatus from "./slices/connectionStatus";
import snackbar from "./slices/snackbar";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import themeMode from "./slices/themeMode";

const persistConfig = {
	key: "msal-selenium",
	storage,
	whitelist: ["authorization"],
	blacklist: [],
};

// Create the root reducer separately so we can extract the RootState type
const rootReducer = combineReducers({
	snackbar,
	connectionStatus,
	themeMode,
	authorization,
	[accountApi.reducerPath]: accountApi.reducer,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);

const setupStore = (preloadedState: any) => {
	return configureStore({
		reducer: persistedReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({
				serializableCheck: {
					ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
				},
			}).concat(accountApi.middleware),
		preloadedState,
	});
};

export default setupStore;
