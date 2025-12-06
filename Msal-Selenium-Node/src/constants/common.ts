export const SELENIUM_ID_TOKEN_KEY = "seleniumIdTokenKey";
export const SELENIUM_ACCOUNT_KEY = "seleniumAccountKey";
export const SELENIUM_ACCESS_TOKEN_KEY = "seleniumAccessTokenKey";
export const SELENIUM_REFRESH_TOKEN_KEY = "seleniumRefreshTokenKey";
export const USING_MSAL_SELENIUM_FALCON = "usingASeleniumAccount";

/**
 * The base URL for the API, sourced from environment variables.
 *
 * @constant {string} baseApiUrl - The base URL for the API.
 */
export const baseApiUrl = import.meta.env.VITE_BASE_API_URL;

export const appName = "msal-selenium";