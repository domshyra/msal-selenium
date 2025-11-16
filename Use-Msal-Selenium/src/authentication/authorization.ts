import {
	AadTokenResponse,
	MsalAccessTokenEntity,
	MsalAccountEntity,
	MsalCredentialEntity,
	MsalRefreshTokenEntity,
	msJwtPayload,
} from "@_types/authorization";
import { SELENIUM_ACCESS_TOKEN_KEY, SELENIUM_ACCOUNT_KEY, SELENIUM_ID_TOKEN_KEY, SELENIUM_REFRESH_TOKEN_KEY } from "@constants/common";

import { IdTokenClaims } from "@azure/msal-browser";
import { jwtDecode } from "jwt-decode";

const target = (scopes: string[]) => ["openid", "profile", "offline_access", ...scopes.map((scope) => scope.toLowerCase())].join(" ");

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 * @param clientId - The app registration client Id.
 */
const loginWithBearerToken = async (token: AadTokenResponse, scopes: string[], clientId: string) => {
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

	const seleniumIdToken: MsalCredentialEntity = buildIdTokenEntity(token.id_token, homeAccountId, realm, scopes, clientId);
	const seleniumAccount: MsalAccountEntity = buildAccountEntity(
		homeAccountId,
		realm,
		localAccountId,
		username,
		name,
		claimsDictionary,
		scopes,
		clientId
	);
	const seleniumAccessToken: MsalAccessTokenEntity = buildAccessTokenEntity(token, homeAccountId, realm, scopes, clientId);
	const seleniumRefreshToken: MsalRefreshTokenEntity = buildRefreshTokenEntity(
		token.refresh_token,
		token.expires_in,
		homeAccountId,
		realm,
		scopes,
		clientId
	);

	window.sessionStorage.setItem(SELENIUM_ID_TOKEN_KEY, JSON.stringify(seleniumIdToken));
	window.sessionStorage.setItem(SELENIUM_ACCOUNT_KEY, JSON.stringify(seleniumAccount));
	window.sessionStorage.setItem(SELENIUM_ACCESS_TOKEN_KEY, JSON.stringify(seleniumAccessToken));
	window.sessionStorage.setItem(SELENIUM_REFRESH_TOKEN_KEY, JSON.stringify(seleniumRefreshToken));
};

/**
 * Builds an access token entity.
 * @param tokenResponse - The token response from the authentication server.
 * @param homeAccountId - The home account Id.
 * @param realm - The realm (tenant Id).
 * @param scopes - the scopes associated with the access token.
 * @param clientId - The app registration client Id.
 * @returns An object representing the access token entity.
 */
const buildAccessTokenEntity = (
	tokenResponse: AadTokenResponse,
	homeAccountId: string,
	realm: string,
	scopes: string[],
	clientId: string
): MsalAccessTokenEntity => {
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
		target: target(scopes),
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
 * @param scopes - the scopes associated with the access token.
 * @param clientId - The app registration client Id.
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
	},
	scopes: string[],
	clientId: string
): MsalAccountEntity => {
	const clientInfo = btoa(JSON.stringify({ uid: localAccountId, utid: realm }));

	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: "",
		credentialType: "Account",
		environment: "login.windows.net",
		target: target(scopes),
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
 * @param scopes - the scopes associated with the access token.
 * @param clientId - The app registration client Id.
 * @returns An object representing the refresh token entity.
 */
const buildRefreshTokenEntity = (
	refreshToken: string,
	expiresIn: number,
	homeAccountId: string,
	realm: string,
	scopes: string[],
	clientId: string
): MsalRefreshTokenEntity => {
	const expiresOn = (Math.floor(Date.now() / 1000) + expiresIn).toString();

	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: refreshToken,
		credentialType: "RefreshToken",
		environment: "login.windows.net",
		target: target(scopes),
		expiresOn: expiresOn,
	};
};

/**
 * Builds an ID token entity.
 * @param idToken - The ID token.
 * @param homeAccountId - The home account ID.
 * @param realm - The realm (tenant ID).
 * @param scopes - the scopes associated with the access token.
 * @param clientId - The app registration client Id.
 * @returns An object representing the ID token entity.
 */
const buildIdTokenEntity = (idToken: string, homeAccountId: string, realm: string, scopes: string[], clientId: string): MsalCredentialEntity => {
	return {
		homeAccountId: homeAccountId,
		clientId: clientId,
		realm: realm,
		secret: idToken,
		credentialType: "IdToken",
		environment: "login.windows.net",
		target: target(scopes),
	};
};

export { buildTenantProfile, loginWithBearerToken };