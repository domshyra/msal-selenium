import { JSX as JSX_2 } from 'react/jsx-runtime';
import { loginWithBearerToken } from './authentication/authorization';
import { MsalSeleniumConfiguration } from './types/authorization';
import { PropsWithChildren } from 'react';
import { default as useCheckForSeleniumTokensInSessionStorage } from './hooks/useCheckForSeleniumTokensInSessionStore';
import { default as useHandleMsalSeleniumLogout } from './hooks/useHandleMsalSeleniumLogout';
import { default as useMsalSelenium } from './hooks/useMsalSelenium';
import { default as useMsalSeleniumAuthentication } from './hooks/useMsalSeleniumAuthentication';
import { default as useSelectorAuthentication } from './hooks/useSelectorAuthentication';
import { default as useSelectorMsal } from './hooks/useSelectorMsal';

export { loginWithBearerToken }

export declare const MsalSeleniumProvider: ({ configuration, children }: MsalSeleniumProviderProps) => JSX_2.Element;

export declare type MsalSeleniumProviderProps = PropsWithChildren<{
    configuration: MsalSeleniumConfiguration;
}>;

export { useCheckForSeleniumTokensInSessionStorage }

export { useHandleMsalSeleniumLogout }

export { useMsalSelenium }

export { useMsalSeleniumAuthentication }

export { useSelectorAuthentication }

export { useSelectorMsal }

export { }
