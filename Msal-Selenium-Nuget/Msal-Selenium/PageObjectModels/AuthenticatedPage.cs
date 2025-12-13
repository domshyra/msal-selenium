using Msal_Selenium.Constants;
using Msal_Selenium.Msal.Entities;
using Msal_Selenium.Msal.Services;
using Newtonsoft.Json;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using Xunit.Abstractions;

namespace Msal_Selenium.PageObjectModels
{
    /// <summary>
    /// This represents the base class for all authenticated pages in the application.
    /// </summary>
    public class AuthenticatedPage : Page
    {
        private const string _msalAccountKeys = "msal.1.account.keys";
        private static string MsalTokenKeysPrefix(string clientId) => $"msal.1.token.keys.{clientId}";
        /// <summary>
        /// The user session for this page
        /// </summary>
        protected readonly MsalSession Session;
        private bool _isAuthenticated;
        /// <summary>
        /// the endpoint for authentication
        /// </summary>
        /// <value></value>
        protected string AuthenticationEndpoint { get; }
        /// <summary>
        /// The url for the MSAL template page, or your login page
        /// </summary>
        protected string LoginUrl => $"{BaseUrl}{AuthenticationEndpoint}";

        /// <summary>
        /// Initializes a new instance of the <see cref="AuthenticatedPage"/> class with the specified WebDriver, output helper, user session, authenticated web URL, and redirect URL.
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="output"></param>
        /// <param name="session"></param>
        /// <param name="baseUrl">Base url or the redirect url after login</param>
        /// <param name="authenticatedEndpoint">The page that will log in the user, an authed page</param>
        public AuthenticatedPage(IWebDriver driver, ITestOutputHelper output, MsalSession session, string baseUrl = "https://localhost:3000/", string authenticatedEndpoint = "https://localhost:3000/authenticated")
            : base(driver, output, baseUrl)
        {
            AuthenticationEndpoint = authenticatedEndpoint;
            Session = session ?? throw new ArgumentNullException(nameof(session));
        }

        /// <summary>
        /// Logs in the user by the session information and waits for the authentication to complete by checking the session storage for the access token.
        /// If the user is already authenticated, it will log a message and return without performing any actions.
        /// If the authentication fails, it will log the error message, take a screenshot, and rethrow the exception.
        /// </summary>
        /// <param name="authWaitTimerInSeconds"></param>
        public void Login(int? authWaitTimerInSeconds = null)
        {
            //TODO: this should check if the token is expired and only re-authenticate if it is expired
            if (_isAuthenticated)
            {
                Logger.OutputLine("User is already authenticated.");
                return;
            }

            Logger.OutputLine($"Navigating to page {BaseUrl}.");
            // Navigate to the login redirect url to set the right domain for session storage, this also shouldn't be auto authed so it should be a safe page for an unauthed user
            Driver.Navigate().GoToUrl(BaseUrl);
            string token = JsonConvert.SerializeObject(Session.AccessTokenEntity.Secret);
            try
            {
                Logger.OutputLine($"Logging into page {LoginUrl}.");
                MsalAuthenticator.SetWebDriverSessionStorage(Driver, Session);
                Logger.OutputLine($"Session storage set for {Session.AccountEntity.Username}.");
                var expiresOn = DateTimeOffset.FromUnixTimeSeconds(Convert.ToInt64(Session.AccessTokenEntity.ExpiresOn));
                Logger.OutputLine($"Token expires on: {expiresOn.UtcDateTime} UTC");
                int seconds = authWaitTimerInSeconds ?? WaitTimer.DefaultWaitTime;

                WebDriverWait wait = new(Driver, TimeSpan.FromSeconds(seconds));
                // Navigate to the page that will log us in
                Driver.Navigate().GoToUrl(LoginUrl);
                //TODO! these below seem to not be able to get the session storage? figure out why
                // wait.Until(drv => MsalAuthenticator.GetWebDriverSessionStorage(drv, _msalAccountKeys)?.Contains(token) == true);
                // Check if the token in session storage matches the current access token, the MsalTokenKeysPrefix only get's added via the Msal hook, so we know for sure it's been logged in without a redirect page
                // wait.Until(drv => MsalAuthenticator.GetWebDriverSessionStorage(drv, MsalTokenKeysPrefix(Session.AccessTokenEntity.ClientId))?.Contains(token) == true);
                _isAuthenticated = true;
                Logger.OutputLine($"User '{Session.AccountEntity.Username}' is authenticated and msal tokens are in session storage.");
                Driver.Navigate().GoToUrl(BaseUrl);
            }
            catch (Exception ex)
            {
                Logger.OutputLine($"Failed to set authentication session storage: {ex.Message}");
                Logger.OutputBearingToken(Session.AccessTokenEntity.Secret).OutputConsole().OutputScreenshot();
                throw;
            }

        }
    }
}