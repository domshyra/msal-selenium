import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistReducer } from "redux-persist";
import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { MsalSeleniumState } from "@_types/authorization";
import { PersistPartial } from "redux-persist/lib/persistReducer";
import { isLocal } from "@tools/env";
import msalSelenium from "./slices/msalSelenium";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web

const persistConfig = {
	key: "msal-selenium",
	storage,
	whitelist: ["msalSelenium"],
	blacklist: [],
};

// Create the root reducer separately so we can extract the RootState type
const rootReducer = combineReducers({
	msalSelenium,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);

const setupStore = (preloadedState?: ({ msalSelenium: MsalSeleniumState } & PersistPartial) | undefined) => {
	return configureStore({
		reducer: persistedReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({
				serializableCheck: {
					ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
				},
			}).concat(),
		preloadedState,
		devTools: isLocal(),
	});
};

export type MsalRootState = ReturnType<typeof rootReducer>;

export default setupStore;
