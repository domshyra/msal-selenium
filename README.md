[![Web](https://github.com/domshyra/msal-selenium/actions/workflows/web.yml/badge.svg?branch=main)](https://github.com/domshyra/msal-selenium/actions/workflows/web.yml) [![Azure](https://github.com/domshyra/msal-selenium/actions/workflows/terraform_apply.yml/badge.svg?branch=main)](https://github.com/domshyra/msal-selenium/actions/workflows/terraform_apply.yml) 

# msal-selenium
Msal auth with helper functions for selenium using a page object model style

This project comes with a few hooks, one just for msal selenium and one to handle the whole auth flow and give a redux state for the auth token and user information and roles.



# Errors 
`An unhandled exception of type 'System.Net.Http.HttpRequestException' occurred in System.Private.CoreLib.dll: 'Failed to acquire token: Bad Request 
 AADSTS65001: The user or administrator has not consented to use the application with ID 'AZURE_APP_REGISTRATION_CLIENT_ID' named 'msal-selenium'`

 this means you need to have the user log in to the app first, or you need to give admin consent to the app registration in entra.




 # C# side of stuff 

 ### WebDriverFactory 

 #### Theory syntax example 
 The webdriver factory is meant to be used to create options for webdrivers and abstract them out for you
 ![theory syntax example](/imgs/theory_syntax_example.png)

 or you can create one on a single line or pass it in as an variable from outside runners if you want all browsers to run in parallel for example. 

 ![fact_syntax_example](/imgs/fact_syntax_example.png)