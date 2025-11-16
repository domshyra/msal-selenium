import { AuthenticationScheme, ExternalTokenResponse, LoadTokenOptions, PublicClientApplication, SilentRequest } from "@azure/msal-browser";
import { MsalAccessTokenEntity, MsalAccountEntity, MsalCredentialEntity, MsalRefreshTokenEntity } from "@_types/authorization";
import { SELENIUM_ACCESS_TOKEN_KEY, SELENIUM_ACCOUNT_KEY, SELENIUM_ID_TOKEN_KEY, SELENIUM_REFRESH_TOKEN_KEY } from "@constants/common";
import { msalConfig, scopes, tenantId } from "@authentication/msalConfig";

import { buildTenantProfile } from "./authorization";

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
		await pca.initialize();
		pca.getAllAccounts();
		const authenticationResult = await pca.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);

		window.sessionStorage.removeItem(SELENIUM_ID_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCOUNT_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_REFRESH_TOKEN_KEY);
		console.log("Tokens set for Selenium");

		return authenticationResult;
	} catch (error: any) {
		console.error(error);
	}

	return null;
}

export { checkForSeleniumTokensInSessionStorage, retrieveAuthenticationTokens, setTokenForSelenium };
