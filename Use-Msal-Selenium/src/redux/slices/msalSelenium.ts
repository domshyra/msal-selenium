import { AuthorizationState, MsalSeleniumState } from "@_types/authorization";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export const initialState: MsalSeleniumState = {
	authorization: {
		accessToken: null,
		expiresOn: null,
		extExpiresOn: null,
		fromCache: false,
		name: null,
		scopes: [],
		uniqueId: null,
		username: null,
		userRoles: [],
	},
	msal: {
		initialized: false,
		usingSelenium: false,
		failedToInitialize: undefined,
	},
};

const msalSelenium = createSlice({
	name: "msalSelenium",
	initialState: initialState,
	reducers: {
		/**
		 * Set if the user is authorized or not, or if the token/cache is expired.
		 * @param {*} state
		 * @param {*} action
		 * @returns
		 */
		setAuthorization: (state: MsalSeleniumState, action: PayloadAction<Partial<AuthorizationState>>) => {
			if (!action) {
				state.authorization = { ...initialState.authorization };
				return;
			}
			if (!action.payload.fromCache || state.authorization.accessToken !== action.payload.accessToken) {
				state.authorization = {
					accessToken: action.payload.accessToken ?? initialState.authorization.accessToken,
					expiresOn: action.payload.expiresOn ?? initialState.authorization.expiresOn,
					extExpiresOn: action.payload.extExpiresOn ?? initialState.authorization.extExpiresOn,
					fromCache: action.payload.fromCache ?? initialState.authorization.fromCache,
					name: action.payload.name ?? initialState.authorization.name,
					scopes: action.payload.scopes ?? initialState.authorization.scopes,
					uniqueId: action.payload.uniqueId ?? initialState.authorization.uniqueId,
					username: action.payload.username ?? initialState.authorization.username,
					userRoles: action.payload.userRoles ?? initialState.authorization.userRoles,
				};
			}
		},
		setMsalInitialized: (state: MsalSeleniumState, action: PayloadAction<boolean>) => {
			state.msal.initialized = action.payload;
		},
		setMsalFailedToInitialize: (state: MsalSeleniumState) => {
			state.msal.initialized = false;
			state.msal.failedToInitialize = true;
		},
		setUsingSelenium: (state: MsalSeleniumState, action: PayloadAction<boolean>) => {
			state.msal.usingSelenium = action.payload;
		},
		setLogout: (state: MsalSeleniumState) => {
			state.authorization = { ...initialState.authorization };
		},
	},
});

export const { setAuthorization, setMsalInitialized, setUsingSelenium, setMsalFailedToInitialize, setLogout } = msalSelenium.actions;

export default msalSelenium.reducer;
