import { AuthorizationState, MsalSeleniumState } from "@_types/authorization";

//KEEP TRYING TO BUNDLE FIRST< THIS CAN BE PLAN B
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

export type MsalSeleniumReducerAction =
	| { type: typeof setAuthorizationAction; payload: Partial<AuthorizationState> }
	| { type: typeof setMsalInitializedAction; payload: boolean }
	| { type: typeof setMsalFailedToInitializeAction }
	| { type: typeof setUsingSeleniumAction; payload: boolean }
	| { type: typeof setLogoutAction };

function msalSeleniumReducer(state = initialState, action: MsalSeleniumReducerAction): MsalSeleniumState {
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
const setAuthorizationInternal = (state: MsalSeleniumState, payload: Partial<AuthorizationState>) => {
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
// action creators
const setLogout = (dispatch: React.Dispatch<MsalSeleniumReducerAction>) => {
	dispatch({ type: setLogoutAction });
};
const setAuthorization = (dispatch: React.Dispatch<MsalSeleniumReducerAction>, payload: Partial<AuthorizationState>) => {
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
