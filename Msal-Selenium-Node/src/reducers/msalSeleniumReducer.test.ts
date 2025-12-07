import { AuthorizationState, MsalSeleniumConfiguration } from "@_types/authorization";
import msalSeleniumReducer, {
	initialState,
	setAuthorizationAction,
	setConfigurationAction,
	setLogoutAction,
	setMsalFailedToInitializeAction,
	setMsalInitializedAction,
	setUsingSeleniumAction,
} from "./msalSeleniumReducer";

import { IPublicClientApplication } from "@azure/msal-browser/lib/types";
import { InteractionType } from "@azure/msal-browser";

describe("msalSeleniumReducer", () => {
	it("should return the initial state when no action is provided", () => {
		const state = msalSeleniumReducer(undefined, { type: "UNKNOWN_ACTION" } as any);
		expect(state).toEqual(initialState);
	});

	it(`should handle ${setAuthorizationAction} action`, () => {
		const payload: AuthorizationState = {
			accessToken: "testToken",
			expiresOn: new Date().toUTCString(),
			extExpiresOn: new Date().toUTCString(),
			fromCache: true,
			name: "Test User",
			scopes: ["scope1"],
			uniqueId: "uniqueId",
			username: "testuser",
			userRoles: ["role1"],
		};
		const state = msalSeleniumReducer(initialState, { type: setAuthorizationAction, payload });
		expect(state.authorization).toEqual(payload);
	});

	it(`should handle ${setMsalInitializedAction} action`, () => {
		const state = msalSeleniumReducer(initialState, { type: setMsalInitializedAction, payload: true });
		expect(state.msal.initialized).toBe(true);
	});

	it(`should handle ${setMsalFailedToInitializeAction} action`, () => {
		const state = msalSeleniumReducer(initialState, { type: setMsalFailedToInitializeAction });
		expect(state.msal.initialized).toBe(false);
		expect(state.msal.failedToInitialize).toBe(true);
	});

	it(`should handle ${setUsingSeleniumAction} action`, () => {
		const state = msalSeleniumReducer(initialState, { type: setUsingSeleniumAction, payload: true });
		expect(state.msal.usingSelenium).toBe(true);
	});

	it(`should handle ${setLogoutAction} action`, () => {
		const modifiedState = {
			...initialState,
			authorization: {
				...initialState.authorization,
				accessToken: "testToken",
			},
		};
		const state = msalSeleniumReducer(modifiedState, { type: setLogoutAction });
		expect(state.authorization).toEqual(initialState.authorization);
	});

	it(`should handle ${setConfigurationAction} action`, () => {
		const payload: MsalSeleniumConfiguration = {
			configuration: { auth: { clientId: "testClientId" } },
			tenantId: "testTenantId",
			scopes: ["scope1"],
			interactionType: InteractionType.Redirect,
			instance: {} as IPublicClientApplication,
		};
		const state = msalSeleniumReducer(initialState, { type: setConfigurationAction, payload });
		expect(state.msalSeleniumConfiguration).toEqual(payload);
	});
});
