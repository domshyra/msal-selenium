import { AadTokenResponse } from './types/authorization';
import { AccountInfo } from '@azure/msal-browser';
import { CheckForResponseType } from './hooks/useCheckForSeleniumTokensInSessionStore';
import { JSX as JSX_2 } from 'react/jsx-runtime';
import { MsalSeleniumConfiguration } from './types/authorization';
import { PropsWithChildren } from 'react';
import { default as useSelectorAuthentication } from './hooks/useSelectorAuthentication';
import { default as useSelectorMsal } from './hooks/useSelectorMsal';

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 */
export declare const loginWithBearerToken: (token: AadTokenResponse, scopes: string[], clientId: string) => Promise<void>;

export declare const MsalSeleniumProvider: ({ configuration, children }: MsalSeleniumProviderProps) => JSX_2.Element;

export declare type MsalSeleniumProviderProps = PropsWithChildren<{
    configuration: MsalSeleniumConfiguration;
}>;

/**
 * Custom hook to check for Selenium tokens in session storage.
 * @returns An object containing:
 *  - seleniumSessionStorage: Information about whether Selenium tokens are in session storage and a version number.
 *  - seleniumAccount: Information about whether the Selenium Falcon is being used, the associated account (if any), and a version number.
 *  - clearSeleniumSessionStorage: Function to clear all Selenium-related tokens from session storage.
 *  - userIsInteractive: Boolean indicating if the user is interactive (not using Selenium and no tokens in session storage, and MSAL is initialized).
 */
export declare function useCheckForSeleniumTokensInSessionStorage(): CheckForResponseType;

/**
 * Custom hook to handle MSAL and Selenium logout.
 * @returns A function to handle logout.
 */
export declare function useHandleMsalSeleniumLogout(): () => void;

/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
export declare function useMsalSelenium(skip?: boolean, showLogs?: boolean): {
    expiresOn: string | null;
};

/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param account - The account information for the user. accounts[0] from useMsal().
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 * @returns An object indicating if the user is MSAL authenticated.
 */
export declare function useMsalSeleniumAuthentication(account: AccountInfo, isOnline?: boolean, showLogs?: boolean, skipSelenium?: boolean, skipRefresh?: boolean): {
    isMsalAuthenticated: boolean;
};

export { useSelectorAuthentication }

export { useSelectorMsal }

export { }
