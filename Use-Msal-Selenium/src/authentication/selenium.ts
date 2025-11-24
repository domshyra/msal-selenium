import {
	AuthenticationResult,
	AuthenticationScheme,
	Configuration,
	ExternalTokenResponse,
	LoadTokenOptions,
	PublicClientApplication,
	SilentRequest,
} from "@azure/msal-browser";
import { MsalAccessTokenEntity, MsalAccountEntity, MsalCredentialEntity, MsalRefreshTokenEntity } from "@_types/authorization";
import {
	SELENIUM_ACCESS_TOKEN_KEY,
	SELENIUM_ACCOUNT_KEY,
	SELENIUM_ID_TOKEN_KEY,
	SELENIUM_REFRESH_TOKEN_KEY,
	USING_MSAL_SELENIUM_FALCON,
} from "@constants/common";

import { SeleniumAccount } from "@hooks/useCheckForSeleniumTokensInSessionStore";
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

//TODO! update with logger
/**
 * Sets the token for Selenium testing.
 * @param tenantId - The tenant Id.
 * @param scopes - The scopes associated with the access token.
 * @param showLogs - Flag to show logs during the process.
 * @returns The authentication result or null if tokens are not found.
 */
async function setTokenForSelenium(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	showLogs: boolean = false
): Promise<AuthenticationResult | null> {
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

	if (showLogs) console.log("Setting token for Selenium");
	//We need to have default and User.Read for scopes for this to work
	const silentRequest: SilentRequest = {
		// scopes: scopes,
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

		// set up the selenium account
		await pca.initialize();
		pca.getAllAccounts();
		authenticationResult = await pca.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);
		if (showLogs) console.log("Setting active account:", authenticationResult.account);

		// check to make sure everything is good and remove the old tokens
		checkForSeleniumAuthenticationResultErrors(authenticationResult);
		pca.setActiveAccount(authenticationResult.account);
		window.sessionStorage.removeItem(SELENIUM_ID_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCOUNT_KEY);
		window.sessionStorage.removeItem(SELENIUM_ACCESS_TOKEN_KEY);
		window.sessionStorage.removeItem(SELENIUM_REFRESH_TOKEN_KEY);
		window.sessionStorage.setItem(
			USING_MSAL_SELENIUM_FALCON,
			JSON.stringify({ usingSelenium: true, account: authenticationResult.account } as SeleniumAccount)
		);

		if (showLogs) console.log("Tokens set for Selenium");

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
		console.error(errorMessage);
		throw new Error(errorMessage);
	}
	if (authResult.account == null) {
		errorMessage = "Account information is missing in authentication result.\n";
	}
	if (authResult.accessToken == null || authResult.accessToken.length === 0) {
		errorMessage += "Access token is missing in authentication result.\n";
	}

	if (errorMessage.length > 0) {
		console.error(errorMessage);
		throw new Error(errorMessage);
	}
}

export { checkForSeleniumTokensInSessionStorage, retrieveAuthenticationTokens, setTokenForSelenium };
