import {
	AadTokenResponse,
	MsalAccessTokenEntity,
	MsalAccountEntity,
	MsalCredentialEntity,
	MsalRefreshTokenEntity,
	msJwtPayload,
} from "@_types/authorization";
import {
	AuthenticationResult,
	AuthenticationScheme,
	ExternalTokenResponse,
	IdTokenClaims,
	LoadTokenOptions,
	PublicClientApplication,
	SilentRequest,
} from "@azure/msal-browser";
import { clientId, msalConfig, scopes, tenantId } from "@authentication/msalConfig";

import { SeleniumAccount } from "@hooks/useCheckForSeleniumTokensInSessionStore";
import { jwtDecode } from "jwt-decode";

export const SELENIUM_ID_TOKEN_KEY = "seleniumIdTokenKey";
export const SELENIUM_ACCOUNT_KEY = "seleniumAccountKey";
export const SELENIUM_ACCESS_TOKEN_KEY = "seleniumAccessTokenKey";
export const SELENIUM_REFRESH_TOKEN_KEY = "seleniumRefreshTokenKey";
export const USING_THE_SELENIUM_FALCON = "usingASeleniumAccount";

const target = ["openid", "profile", "offline_access", scopes[0].toLowerCase()].join(" ");

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 */
const loginWithBearerToken = async (token: AadTokenResponse) => {
	const idToken = jwtDecode<msJwtPayload>(token.id_token);
	const localAccountId = idToken.oid;
	const realm = idToken.tid;
	const homeAccountId = `${localAccountId}.${realm}`;
	const username = idToken.preferred_username;
	const name = idToken.name;

	const claimsDictionary: { [key: string]: any } = {} as { [key in keyof msJwtPayload]: any };

	Object.keys(idToken).forEach((key) => {
		if (key === "roles") {
			if (claimsDictionary[key]) {
				claimsDictionary[key] = [...claimsDictionary[key], idToken[key]];
			} else {
				claimsDictionary[key] = [idToken[key]];
			}
		} else {
			claimsDictionary[key] = idToken[key as keyof msJwtPayload];
		}
	});

	const seleniumIdToken: MsalCredentialEntity = buildIdTokenEntity(token.id_token, homeAccountId, realm);
	const seleniumAccount: MsalAccountEntity = buildAccountEntity(homeAccountId, realm, localAccountId, username, name, claimsDictionary);
	const seleniumAccessToken: MsalAccessTokenEntity = buildAccessTokenEntity(token, homeAccountId, realm);
	const seleniumRefreshToken: MsalRefreshTokenEntity = buildRefreshTokenEntity(token.refresh_token, token.expires_in, homeAccountId, realm);

	window.sessionStorage.setItem(SELENIUM_ID_TOKEN_KEY, JSON.stringify(seleniumIdToken));
	window.sessionStorage.setItem(SELENIUM_ACCOUNT_KEY, JSON.stringify(seleniumAccount));
	window.sessionStorage.setItem(SELENIUM_ACCESS_TOKEN_KEY, JSON.stringify(seleniumAccessToken));
	window.sessionStorage.setItem(SELENIUM_REFRESH_TOKEN_KEY, JSON.stringify(seleniumRefreshToken));
};

/**
 * Builds an access token entity.
 * @param tokenResponse - The token response from the authentication server.
 * @param homeAccountId - The home account ID.
 * @param realm - The realm (tenant ID).
 * @returns An object representing the access token entity.
 */
const buildAccessTokenEntity = (tokenResponse: AadTokenResponse, homeAccountId: string, realm: string): MsalAccessTokenEntity => {
	const cachedAt = Math.floor(Date.now() / 1000).toString();
	const expiresOn = (Math.floor(Date.now() / 1000) + tokenResponse.expires_in).toString();
	const extendedExpiresOn = (Math.floor(Date.now() / 1000) + tokenResponse.ext_expires_in).toString();

	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: tokenResponse.access_token,
		credentialType: "AccessToken",
		environment: "login.windows.net",
		target: target,
		cachedAt: cachedAt,
		expiresOn: expiresOn,
		extendedExpiresOn: extendedExpiresOn,
		tokenType: "Bearer",
	};
};

/**
 * Builds an account entity.
 * @param homeAccountId - The home account ID.
 * @param realm - The realm (tenant ID).
 * @param localAccountId - The local account ID.
 * @param username - The username.
 * @param name - The name of the user.
 * @param claims - The claims associated with the account.
 * @returns An object representing the account entity.
 */
const buildAccountEntity = (
	homeAccountId: string,
	realm: string,
	localAccountId: string,
	username: string,
	name: string,
	claims: IdTokenClaims & {
		[key: string]: unknown;
	}
): MsalAccountEntity => {
	const clientInfo = btoa(JSON.stringify({ uid: localAccountId, utid: realm }));

	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: "",
		credentialType: "Account",
		environment: "login.windows.net",
		target: target,
		localAccountId: localAccountId,
		username: username,
		authorityType: "MSSTS",
		name: name,
		clientInfo: clientInfo,
		idTokenClaims: claims,
		tenantProfiles: buildTenantProfile(realm, localAccountId, name, username),
	};
};

const buildTenantProfile = (tenantId: string, localAccountId: string, name: string, username: string) => {
	return new Map([
		[
			tenantId,
			{
				isHomeTenant: true,
				tenantId: tenantId,
				localAccountId: localAccountId,
				name: name,
				environment: "login.windows.net",
				username: username,
			},
		],
	]);
};

/**
 * Builds a refresh token entity.
 * @param refreshToken - The refresh token.
 * @param expiresIn - The expiration time in seconds.
 * @param homeAccountId - The home account ID.
 * @param realm - The realm (tenant ID).
 * @returns An object representing the refresh token entity.
 */
const buildRefreshTokenEntity = (refreshToken: string, expiresIn: number, homeAccountId: string, realm: string): MsalRefreshTokenEntity => {
	const expiresOn = (Math.floor(Date.now() / 1000) + expiresIn).toString();

	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: refreshToken,
		credentialType: "RefreshToken",
		environment: "login.windows.net",
		target: target,
		expiresOn: expiresOn,
	};
};

/**
 * Builds an ID token entity.
 * @param idToken - The ID token.
 * @param homeAccountId - The home account ID.
 * @param realm - The realm (tenant ID).
 * @returns An object representing the ID token entity.
 */
const buildIdTokenEntity = (idToken: string, homeAccountId: string, realm: string): MsalCredentialEntity => {
	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: idToken,
		credentialType: "IdToken",
		environment: "login.windows.net",
		target: target,
	};
};

const checkForSeleniumTokensInSessionStorage = () => {
	//Used for Msal to get a token in dev/local for testing
	const {
		seleniumIdToken,
		seleniumAccount,
		seleniumAccessToken,
		seleniumRefreshToken,
	}: {
		seleniumIdToken: MsalCredentialEntity;
		seleniumAccount: MsalAccountEntity;
		seleniumAccessToken: MsalAccessTokenEntity;
		seleniumRefreshToken: MsalRefreshTokenEntity;
	} = retrieveAuthenticationTokens();

	//We need to have default and User.Read for scopes for this to work
	if (
		Object.keys(seleniumIdToken).length !== 0 &&
		Object.keys(seleniumAccount).length !== 0 &&
		Object.keys(seleniumAccessToken).length !== 0 &&
		Object.keys(seleniumRefreshToken).length !== 0
	) {
		return true;
	}
	return false;
};

function retrieveAuthenticationTokens() {
	const seleniumIdToken: MsalCredentialEntity = JSON.parse(window.sessionStorage.getItem(SELENIUM_ID_TOKEN_KEY) ?? "{}");
	const seleniumAccount: MsalAccountEntity = JSON.parse(window.sessionStorage.getItem(SELENIUM_ACCOUNT_KEY) ?? "{}");
	const seleniumAccessToken: MsalAccessTokenEntity = JSON.parse(window.sessionStorage.getItem(SELENIUM_ACCESS_TOKEN_KEY) ?? "{}");
	const seleniumRefreshToken: MsalRefreshTokenEntity = JSON.parse(window.sessionStorage.getItem(SELENIUM_REFRESH_TOKEN_KEY) ?? "{}");
	return { seleniumIdToken, seleniumAccount, seleniumAccessToken, seleniumRefreshToken };
}

/**
 * Sets the token for Selenium testing.
 *
 */
async function setTokenForSelenium() {
	if (!checkForSeleniumTokensInSessionStorage()) {
		return null;
	}
	//Used for Msal to get a token in dev/local for testing
	const {
		seleniumIdToken,
		seleniumAccount,
		seleniumAccessToken,
		seleniumRefreshToken,
	}: {
		seleniumIdToken: MsalCredentialEntity;
		seleniumAccount: MsalAccountEntity;
		seleniumAccessToken: MsalAccessTokenEntity;
		seleniumRefreshToken: MsalRefreshTokenEntity;
	} = retrieveAuthenticationTokens();

	//We need to have default and User.Read for scopes for this to work
	console.log("Setting token for Selenium");
	const silentRequest: SilentRequest = {
		scopes: scopes,
		authority: `https://login.microsoftonline.com/${tenantId}`,
		account: {
			homeAccountId: seleniumAccount.homeAccountId,
			environment: seleniumAccount.environment,
			tenantId: tenantId,
			username: seleniumAccount.username,
			localAccountId: seleniumAccount.localAccountId,
			name: seleniumAccount.name,
			authorityType: seleniumAccount.authorityType,
			idTokenClaims: seleniumAccount.idTokenClaims,
			idToken: seleniumIdToken.secret,
			tenantProfiles: buildTenantProfile(tenantId, seleniumAccount.localAccountId, seleniumAccount.name, seleniumAccount.username), //note: this is build because JS doesn't support this property when Json.stringify is called
		},
	};

	const serverResponse: ExternalTokenResponse = {
		id_token: seleniumIdToken.secret,
		token_type: AuthenticationScheme.BEARER,
		scope: scopes.join(" "),
		access_token: seleniumAccessToken.secret,
		refresh_token: seleniumRefreshToken.secret,
		expires_in: 3599,
		client_info: seleniumAccount.clientInfo,
	};

	const loadTokenOptions: LoadTokenOptions = {
		clientInfo: seleniumAccount.clientInfo,
		extendedExpiresOn: 6599,
	};
	const pca = new PublicClientApplication(msalConfig);

	try {
		let authenticationResult: AuthenticationResult | null = null;
		// if (instance == null || instance === undefined) {
		await pca.initialize();
		pca.getAllAccounts();
		authenticationResult = await pca.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);
		console.log("Setting active account:", authenticationResult.account);
		pca.setActiveAccount(authenticationResult.account);
		// }
		// else {
		// 	await instance.initialize();
		// 	instance.getAllAccounts();
		// 	authenticationResult = await instance.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);
		// 	console.log("Setting active account:", authenticationResult.account);
		// 	instance.setActiveAccount(authenticationResult.account);
		// }
		checkForSeleniumAuthenticationResultErrors(authenticationResult);
		window.sessionStorage.removeItem(SELENIUM_ID_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCOUNT_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_REFRESH_TOKEN_KEY);
		window.sessionStorage.setItem(
			USING_THE_SELENIUM_FALCON,
			JSON.stringify({ usingSelenium: true, account: authenticationResult.account } as SeleniumAccount)
		);

		console.log("Tokens set for Selenium");

		return authenticationResult;
	} catch (error: any) {
		console.error(error);
	}

	return null;
}

function checkForSeleniumAuthenticationResultErrors(authResult: AuthenticationResult | null) {
	let errorMessage: string = "";
	if (authResult == null) {
		errorMessage = "Authentication result is null.\n";
		throw new Error(errorMessage);
	}
	if (authResult.account == null) {
		errorMessage = "Account information is missing in authentication result.\n";
	}
	if (authResult.accessToken == null || authResult.accessToken.length === 0) {
		errorMessage += "Access token is missing in authentication result.\n";
	}

	if (errorMessage.length > 0) {
		throw new Error(errorMessage);
	}
}

export { buildTenantProfile, checkForSeleniumTokensInSessionStorage, loginWithBearerToken, retrieveAuthenticationTokens, setTokenForSelenium };
