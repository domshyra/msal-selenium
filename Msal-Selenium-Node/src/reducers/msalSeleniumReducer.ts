import { AuthorizationState, MsalSeleniumConfiguration, MsalSeleniumState } from "@_types/authorization";
import { Configuration, InteractionType } from "@azure/msal-browser";

import { IPublicClientApplication } from "@azure/msal-browser/lib/types";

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
	msalSeleniumConfiguration: {
		configuration: {} as Configuration,
		tenantId: "",
		scopes: [],
		interactionType: InteractionType.Redirect,
		instance: {} as IPublicClientApplication,
	},
};

export const setAuthorizationAction = "SET_AUTHORIZATION";
export const setMsalInitializedAction = "SET_MSAL_INITIALIZED";
export const setMsalFailedToInitializeAction = "SET_MSAL_FAILED_TO_INITIALIZE";
export const setUsingSeleniumAction = "SET_USING_SELENIUM";
export const setConfigurationAction = "SET_CONFIGURATION";
export const setLogoutAction = "SET_LOGOUT";

export type MsalSeleniumReducerAction =
	| { type: typeof setAuthorizationAction; payload: AuthorizationState }
	| { type: typeof setMsalInitializedAction; payload: boolean }
	| { type: typeof setMsalFailedToInitializeAction }
	| { type: typeof setUsingSeleniumAction; payload: boolean }
	| { type: typeof setConfigurationAction; payload: MsalSeleniumConfiguration }
	| { type: typeof setLogoutAction };

function msalSeleniumReducer(
	state: MsalSeleniumState = { ...initialState } as MsalSeleniumState,
	action: MsalSeleniumReducerAction
): MsalSeleniumState {
	switch (action.type) {
		case setAuthorizationAction:
			setAuthorizationInternal(state, action.payload);
			return state;
		case setMsalInitializedAction:
			setMsalInitializedInternal(state, action.payload);
			return state;
		case setMsalFailedToInitializeAction:
			setMsalFailedToInitializeInternal(state);
			return state;
		case setUsingSeleniumAction:
			setUsingSeleniumInternal(state, action.payload);
			return state;
		case setConfigurationAction:
			setConfigurationInternal(state, action.payload);
			return state;
		case setLogoutAction:
			setLogoutInternal(state);
			return state;
		default:
			return state;
	}
}
/**
 * Set if the user is authorized or not, or if the token/cache is expired.
 * @param {*} state
 * @param {*} action
 * @returns
 */
const setAuthorizationInternal = (state: MsalSeleniumState, payload: AuthorizationState) => {
	if (!payload) {
		state.authorization = { ...initialState.authorization };
		return;
	}
	if (!payload.fromCache || state.authorization.accessToken !== payload.accessToken) {
		state.authorization = {
			accessToken: payload.accessToken ?? initialState.authorization.accessToken,
			expiresOn: payload.expiresOn ?? initialState.authorization.expiresOn,
			extExpiresOn: payload.extExpiresOn ?? initialState.authorization.extExpiresOn,
			fromCache: payload.fromCache ?? initialState.authorization.fromCache,
			name: payload.name ?? initialState.authorization.name,
			scopes: payload.scopes ?? initialState.authorization.scopes,
			uniqueId: payload.uniqueId ?? initialState.authorization.uniqueId,
			username: payload.username ?? initialState.authorization.username,
			userRoles: payload.userRoles ?? initialState.authorization.userRoles,
		};
	}
};
function setMsalInitializedInternal(state: MsalSeleniumState, payload: boolean) {
	state.msal.initialized = payload;
}
function setMsalFailedToInitializeInternal(state: MsalSeleniumState) {
	state.msal.initialized = false;
	state.msal.failedToInitialize = true;
}
function setUsingSeleniumInternal(state: MsalSeleniumState, payload: boolean) {
	state.msal.usingSelenium = payload;
}
function setLogoutInternal(state: MsalSeleniumState) {
	state.authorization = { ...initialState.authorization };
}
function setConfigurationInternal(state: MsalSeleniumState, payload: MsalSeleniumConfiguration) {
	if (!payload) {
		console.error("MsalSeleniumConfiguration payload is undefined", payload);
		throw new Error("MsalSeleniumConfiguration payload is required");
	}
	if (!payload.instance) {
		console.error("MsalSeleniumConfiguration instance is undefined", payload);
		throw new Error("MsalSeleniumConfiguration instance is required");
	}
	if (!payload.tenantId) {
		console.error("MsalSeleniumConfiguration tenantId is undefined", payload);
		throw new Error("MsalSeleniumConfiguration tenantId is required");
	}
	if (!payload.configuration) {
		console.error("MsalSeleniumConfiguration configuration is undefined", payload);
		throw new Error("MsalSeleniumConfiguration configuration is required");
	}
	state.msalSeleniumConfiguration = {
		// configuration: payload.configuration,
		configuration: payload.configuration,
		tenantId: payload.tenantId,
		scopes: payload.scopes,
		instance: payload.instance,
		interactionType: payload.interactionType ?? InteractionType.Redirect,
	};
}
// action creators
const setLogout = (dispatch: React.Dispatch<MsalSeleniumReducerAction>) => {
	dispatch({ type: setLogoutAction });
};
const setAuthorization = (dispatch: React.Dispatch<MsalSeleniumReducerAction>, payload: AuthorizationState) => {
	dispatch({ type: setAuthorizationAction, payload });
};
const setMsalInitialized = (dispatch: React.Dispatch<MsalSeleniumReducerAction>, payload: boolean) => {
	dispatch({ type: setMsalInitializedAction, payload });
};
const setMsalFailedToInitialize = (dispatch: React.Dispatch<MsalSeleniumReducerAction>) => {
	dispatch({ type: setMsalFailedToInitializeAction });
};
const setUsingSelenium = (dispatch: React.Dispatch<MsalSeleniumReducerAction>, payload: boolean) => {
	dispatch({ type: setUsingSeleniumAction, payload });
};

export { setAuthorization, setMsalInitialized, setMsalFailedToInitialize, setUsingSelenium, setLogout };

export default msalSeleniumReducer;
