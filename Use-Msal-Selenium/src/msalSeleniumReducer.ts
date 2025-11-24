import { AuthorizationState, MsalSeleniumState } from "@_types/authorization";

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

const setAuthorizationAction = "SET_AUTHORIZATION";
const setMsalInitializedAction = "SET_MSAL_INITIALIZED";
const setMsalFailedToInitializeAction = "SET_MSAL_FAILED_TO_INITIALIZE";
const setUsingSeleniumAction = "SET_USING_SELENIUM";
const setLogoutAction = "SET_LOGOUT";

type MsalSeleniumReducerAction =
	| { type: typeof setAuthorizationAction; payload: Partial<AuthorizationState> }
	| { type: typeof setMsalInitializedAction; payload: boolean }
	| { type: typeof setMsalFailedToInitializeAction }
	| { type: typeof setUsingSeleniumAction; payload: boolean }
	| { type: typeof setLogoutAction };

function msalSeleniumReducer(state = initialState, action: MsalSeleniumReducerAction): MsalSeleniumState {
	switch (action.type) {
		case setAuthorizationAction:
			setAuthorization(state, action.payload);
			return state;
		case setMsalInitializedAction:
			setMsalInitialized(state, action.payload);
			return state;
		case setMsalFailedToInitializeAction:
			setMsalFailedToInitialize(state);
			return state;
		case setUsingSeleniumAction:
			setUsingSelenium(state, action.payload);
			return state;
		case setLogoutAction:
			setLogout(state);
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
const setAuthorization = (state: MsalSeleniumState, payload: Partial<AuthorizationState>) => {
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
function setMsalInitialized(state: MsalSeleniumState, payload: boolean) {
	state.msal.initialized = payload;
}
function setMsalFailedToInitialize(state: MsalSeleniumState) {
	state.msal.initialized = false;
	state.msal.failedToInitialize = true;
}
function setUsingSelenium(state: MsalSeleniumState, payload: boolean) {
	state.msal.usingSelenium = payload;
}
function setLogout(state: MsalSeleniumState) {
	state.authorization = { ...initialState.authorization };
}
export default msalSeleniumReducer;
