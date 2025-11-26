import { AccountInfo } from '@azure/msal-browser';
import { Configuration } from '@azure/msal-browser';
import { InteractionStatus } from '@azure/msal-browser';
import { InteractionType } from '@azure/msal-browser';
import { IPublicClientApplication } from '@azure/msal-browser';
import { IPublicClientApplication as IPublicClientApplication_2 } from '@azure/msal-browser/lib/types';
import { JSX as JSX_2 } from 'react/jsx-runtime';
import { PropsWithChildren } from 'react';

declare interface AadTokenResponse {
    access_token: string;
    expires_in: number;
    ext_expires_in: number;
    token_type: string;
    id_token: string;
    refresh_token: string;
}

declare type AuthorizationState = {
    accessToken: string | null;
    fromCache: boolean;
    expiresOn: string | null;
    scopes: Array<string>;
    uniqueId: string | null;
    userRoles: Array<string> | undefined;
    name: string | null | undefined;
    username: string | null;
    extExpiresOn: string | null;
};

declare type CheckForResponseType = {
    accountToUse: AccountInfo | undefined;
    clearSeleniumSessionStorage: () => void;
    msalAuthenticated: boolean;
    renderMsalTemplateSection: boolean;
    renderForMsalSelenium: boolean;
    seleniumAccount: SeleniumAccount;
    seleniumSessionStorage: SeleniumSessionStorageTokens;
    userIsInteractive: boolean;
};

/**
 * Logs in with a bearer token.
 * @param token - The token to log in with.
 * @param scopes - The scopes associated with the access token.
 * @param clientId - The app registration client Id.
 */
export declare const loginWithBearerToken: (token: AadTokenResponse, scopes: string[], clientId: string) => Promise<void>;

/**
 * Wrapper for the MsalAuthenticationTemplate to be used in Selenium scenarios.
 * @see {@link https://azuread.github.io/microsoft-authentication-library-for-js/ref/modules/_azure_msal_react.html#MsalAuthenticationTemplate MsalAuthenticationTemplate Documentation}
 * @param param0
 * @returns
 */
export declare const MsalSeleniumAuthenticationTemplate: ({ children }: PropsWithChildren) => JSX_2.Element;

declare type MsalSeleniumConfiguration = {
    configuration: Configuration;
    tenantId: string;
    scopes: string[];
    instance: IPublicClientApplication_2;
    interactionType?: InteractionType;
};

/**
 * MsalSeleniumProvider component that provides MSAL context to its children.
 * @returns JSX.Element This right now wraps the MsalProvider from @azure/msal-react and provides the MsalSeleniumContext to its children.
 */
export declare const MsalSeleniumProvider: ({ configuration, children }: MsalSeleniumProviderProps) => JSX_2.Element;

declare type MsalSeleniumProviderProps = PropsWithChildren<{
    configuration: MsalSeleniumConfiguration;
}>;

declare type MsalState = {
    initialized: boolean;
    usingSelenium?: boolean;
    failedToInitialize?: boolean;
};

declare type SeleniumAccount = {
    usingSelenium: boolean;
    account?: AccountInfo;
    version: number;
};

declare type SeleniumSessionStorageTokens = {
    tokensInSessionStorage: boolean;
    version: number;
};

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
export declare const useHandleMsalSeleniumLogout: () => () => void;

/**
 * Custom hook to handle MSAL authentication specifically for Selenium testing.
 * It initializes MSAL, checks for Selenium tokens in session storage, and acquires tokens silently.
 * @param tenantId - The tenant ID for the authentication.
 * @param scopes - The scopes for which the token is requested.
 * @param skip - Optional flag to skip the Selenium token handling.
 * @param showLogs - Flag to show logs during the process.
 * @returns An object containing the token expiration time and initialization status.
 */
export declare function useMsalSelenium(skip?: boolean, showLogs?: boolean): {
    expiresOn: string | null;
};

/**
 * Sets up the authentication for the app from MSAL and handles token expiration.
 * @param isOnline - Indicates if the application is online.
 * @param skipSelenium - Optional flag to skip Selenium integration.
 * @param showLogs - Optional flag to show logs during the process.
 * @param skipRefresh - Optional flag to skip token refresh.
 * @returns An object containing the MSAL accounts, authentication status, interaction status, and MSAL instance.
 */
export declare function useMsalSeleniumAuthentication(isOnline?: boolean, showLogs?: boolean, skipSelenium?: boolean, skipRefresh?: boolean): {
    accounts: AccountInfo[];
    isMsalAuthenticated: boolean;
    inProgress: InteractionStatus;
    instance: IPublicClientApplication;
};

/**
 * Custom hook to retrieve the authentication piece from MsalSeleniumContext.
 * @returns The authentication state from MsalSeleniumState.
 */
export declare const useSelectorAuthentication: () => AuthorizationState;

/**
 * Custom hook to retrieve the MSAL piece from MsalSeleniumContext.
 * @returns The MSAL state from MsalSeleniumState.
 */
export declare const useSelectorMsal: () => MsalState;

export { }
