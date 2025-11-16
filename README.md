[![Web](https://github.com/domshyra/msal-selenium/actions/workflows/web.yml/badge.svg?branch=main)](https://github.com/domshyra/msal-selenium/actions/workflows/web.yml) [![Azure](https://github.com/domshyra/msal-selenium/actions/workflows/terraform_apply.yml/badge.svg?branch=main)](https://github.com/domshyra/msal-selenium/actions/workflows/terraform_apply.yml) 

# msal-selenium
Msal auth with helper functions for selenium using a page object model style

This project comes with a few hooks, one just for msal selenium and one to handle the whole auth flow and give a redux state for the auth token and user information and roles.



# Errors / Troubleshooting
`An unhandled exception of type 'System.Net.Http.HttpRequestException' occurred in System.Private.CoreLib.dll: 'Failed to acquire token: Bad Request 
 AADSTS65001: The user or administrator has not consented to use the application with ID 'AZURE_APP_REGISTRATION_CLIENT_ID' named 'msal-selenium'`

 this means you need to have the user log in to the app first, or you need to give admin consent to the app registration in entra.


## mac os / safari issues
`Could not create a session: You must enable 'Allow remote automation' in the Developer section of Safari Settings to control Safari via WebDriver. (SessionNotCreated)` - if you are using safari on mac os you need to enable remote automation in the safari settings under the developer tab. (if you don't see the developer tab you need to enable it in safari preferences -> advanced -> show develop menu in menu bar)


 # C# side of stuff 

 ### WebDriverFactory 

 #### Theory syntax example 
 The webdriver factory is meant to be used to create options for webdrivers and abstract them out for you
 ![theory syntax example](/imgs/theory_syntax_example.png)

 or you can create one on a single line or pass it in as an variable from outside runners if you want all browsers to run in parallel for example. 

 ![fact_syntax_example](/imgs/fact_syntax_example.png)




# Why does this exits / Protected route stuff for later 

## The two ways this works,
1. with the auth tempalte for a regular user
2. with a selenium user via the sessionStorage account so when it refetches out it has all the detials of the account and can get a token without adding an orign header.

### Regular flow works with template but causes a CORS on the ticket / page refreshes 
when using the template without the selenium account stuff, this will occur on page refreshes as it will add a `session storage` item with the name origin on it. this is used in the silent token fetch request. Once side loaded it will work on the SPA, but upon a page refresh or navigate to a new page via url this will cause an error saying  `Description: AADSTS9002326: Cross-origin token redemption is permitted only for the 'Single-Page Application' client-type. Request origin: 'https://msal-selenium.com'. Trace ID: <SOME_GUID> Correlation ID: <SOME_GUID> Timestamp: 2025-08-20 17:16:50Z `


### Regular flow works with template but cannot load a selenium account. 
This seems to occur when we don't log in with a new pca 

```js
			await instance.initialize();
			instance.getAllAccounts();
			authenticationResult = await instance.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);
			console.log("Setting active account:", authenticationResult.account);
			instance.setActiveAccount(authenticationResult.account);
```

vs 

```js 
const pca = new PublicClientApplication(msalConfig);
await pca.initialize();
 pca.getAllAccounts();
 authenticationResult = await pca.getTokenCache().loadExternalTokens(silentRequest, serverResponse, loadTokenOptions);
 console.log("Setting active account:", authenticationResult.account);
 pca.setActiveAccount(authenticationResult.account);
```

### Regular account doesn't work 

if you remove the `MsalAuthenticationTemplate` the regular auth flow just won't work

```js
		return <MsalAuthenticationTemplate interactionType={InteractionType.Redirect}>
			{AuthenticatedContent}
		</MsalAuthenticationTemplate>;
```


#### Stuff tried 

doesn't seem like you can use the login method at all as it will get stuck in a redirect loop 
```js
const authenticated = useIsAuthenticated();
	if (!authenticated) {
		login(InteractionType.Redirect, { scopes });
	}
```
