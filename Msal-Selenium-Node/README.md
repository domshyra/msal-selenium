# Msal-Selenium react hooks and utilities

## Methods

```tsx
/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant ID for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
export function useMsalSelenium(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	skip?: boolean,
	showLogs?: boolean
): {
	expiresOn: string | null;
};

/**
 * Custom hook to handle MSAL and Selenium logout.
 * @returns A function to handle logout.
 */
export function useHandleMsalSeleniumLogout();

/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant Id.
 * @param scopes - The scopes associated with the access token.
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 */
export function useAuthentication(
	msalConfig: Configuration,
	tenantId: string,
	scopes: string[],
	isOnline?: boolean,
	showLogs?: boolean,
	skipSelenium?: boolean,
	skipRefresh?: boolean
): void;

/**
 * Custom hook to check for Selenium tokens in session storage.
 * @returns An object containing:
 *  - seleniumSessionStorage: Information about whether Selenium tokens are in session storage and a version number.
 *  - seleniumAccount: Information about whether the Selenium Falcon is being used, the associated account (if any), and a version number.
 *  - clearSeleniumSessionStorage: Function to clear all Selenium-related tokens from session storage.
 *  - userIsInteractive: Boolean indicating if the user is interactive (not using Selenium and no tokens in session storage, and MSAL is initialized).
 */
export function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType;

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 * @param clientId - The app registration client Id.
 */
export const loginWithBearerToken: (token: AadTokenResponse, scopes: string[], clientId: string) => Promise<void> = async(token, scopes, clientId);
```

## Module Overview

This module contains functions defined in `msal-selenium.tsx` that are used for handling authentication flows and interactions with MSAL (Microsoft Authentication Library).

## Making changes

This is clunky right now but works for development purposes... the goal is to automate this better in the future.

To make changes to this package, follow these steps:

1. Navigate to the `Use-Msal-Selenium` directory.
2. Make the necessary changes to the code files.
3. Run `npm run build` to compile the TypeScript code and generate the `dist` folder.
4. The compiled code in the `dist` folder will be used by the `Demo/Web` project.
5. In order for the `Demo/Web` project to reflect the changes of the new dist, you need to delete the old `node_modules` folder under the `Demo/Web/node_modules` so it's no longer stale.
6. In the `Demo/Web` directory, run `npm install` to reinstall the updated package from the local path.
7. Then restart Vite development server if it's running (`npm run dev` or vscode's `web` task for debugging).

### Notes:

- The package is linked to the `Demo/Web` project via the Vite configuration, ensuring proper integration.
- Type definitions for the package are provided through the `.d.ts` files, enabling type safety and IntelliSense support done with vite plugin for rollup.
