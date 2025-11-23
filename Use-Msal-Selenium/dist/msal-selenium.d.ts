import { AadTokenResponse } from './types/authorization';
import { AuthorizationState } from './types/authorization';
import { CheckForResponseType } from './hooks/useCheckForSeleniumTokensInSessionStore';
import { Configuration } from '@azure/msal-browser';
import { default as default_2 } from 'react';
import { JSX as JSX_2 } from 'react/jsx-runtime';
import { MsalSeleniumState } from './types/authorization';
import { MsalState } from './types/authorization';
import { ReactReduxContextValue } from 'react-redux';
import { UseSelector } from 'react-redux';

export { AuthorizationState }

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 * @param clientId - The app registration client Id.
 */
export declare const loginWithBearerToken: (token: AadTokenResponse, scopes: string[], clientId: string) => Promise<void>;

export declare type MsalSeleniumContextType = ReactReduxContextValue<{
    msalSelenium: MsalSeleniumState;
}, any> | null;

/**
 * Provider component for MSAL Selenium authentication.
 * @param param0 - The children components to be rendered within the provider.
 * @returns The provider component wrapping the children.
 * @example
 * <MsalProvider instance={msalInstance}>
 *   <MsalSeleniumProvider>
 *     <App />
 *   </MsalSeleniumProvider>
 * </MsalProvider>
 */
export declare const MsalSeleniumProvider: ({ children }: default_2.PropsWithChildren<object>) => JSX_2.Element;

export { MsalSeleniumState }

export { MsalState }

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
export declare function useAuthentication(msalConfig: Configuration, tenantId: string, scopes: string[], isOnline?: boolean, showLogs?: boolean, skipSelenium?: boolean, skipRefresh?: boolean): void;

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
 * @param msalConfig - The MSAL configuration.
 * @param tenantId - The tenant ID for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
export declare function useMsalSelenium(msalConfig: Configuration, tenantId: string, scopes: string[], skip?: boolean, showLogs?: boolean): {
    expiresOn: string | null;
};

export declare const useMsalSeleniumAuthorizationSelector: UseSelector<MsalSeleniumState["authorization"]>;

export declare const useMsalSeleniumSelector: UseSelector<MsalSeleniumState>;

export { }
