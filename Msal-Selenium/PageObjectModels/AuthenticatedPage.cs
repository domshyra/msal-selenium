using Msal_Selenium.Constants;
using Msal_Selenium.Msal.Entities;
using Msal_Selenium.Msal.Services;
using Newtonsoft.Json;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using Xunit.Abstractions;

namespace Msal_Selenium.PageObjectModels
{
    public class AuthenticatedPage : Page
    {
        private const string _msalAccountKeys = "msal.account.keys";
        private static string MsalTokenKeysPrefix(string clientId) => $"msal.token.keys.{clientId}";
        /// <summary>
        /// The user session for this page
        /// </summary>
        protected readonly MsalSession Session;
        private bool _isAuthenticated;

        /// <summary>
        /// Initializes a new instance of the <see cref="AuthenticatedPage"/> class with the specified WebDriver, output helper, user session, authenticated web URL, and redirect URL.
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="output"></param>
        /// <param name="session"></param>
        /// <param name="redirectUrl">Homepage or the redirect url after login</param>
        public AuthenticatedPage(IWebDriver driver, ITestOutputHelper output, MsalSession session, string redirectUrl = "https://localhost:3000/")
            : base(driver, output, redirectUrl)
        {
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
            if (_isAuthenticated)
            {
                Logger.OutputLine("User is already authenticated.");
                return;
            }

            Driver.Navigate().GoToUrl(Driver.Url); // Navigate to the current URL to set the domain for the cookie
            string token = JsonConvert.SerializeObject(Session.AccessTokenEntity.AccessToken);
            try
            {
                MsalAuthenticator.SetWebDriverSessionStorage(Driver, Session);
                Logger.OutputLine($"Session storage set for {Session.AccountEntity.Username}.");
                var expiresOn = DateTimeOffset.FromUnixTimeSeconds(Convert.ToInt64(Session.AccessTokenEntity.ExpiresOn));
                Logger.OutputLine($"Token expires on: {expiresOn.UtcDateTime} UTC");
                int seconds = authWaitTimerInSeconds ?? WaitTimer.DefaultWaitTime;

                WebDriverWait wait = new(Driver, TimeSpan.FromSeconds(seconds));
                Driver.Navigate().GoToUrl(Url);
                // Check if the token in session storage matches the current access token
                wait.Until(drv => MsalAuthenticator.GetWebDriverSessionStorage(drv, MsalTokenKeysPrefix(Session.AccessTokenEntity.ClientId))?.Contains(token) == true);
                wait.Until(drv => MsalAuthenticator.GetWebDriverSessionStorage(drv, _msalAccountKeys)?.Contains(token) == true);
                _isAuthenticated = true;
                Logger.OutputLine($"User '{Session.AccountEntity.Username}' is authenticated and msal tokens are in session storage.");

            }
            catch (Exception ex)
            {
                Logger.OutputLine($"Failed to set authentication session storage: {ex.Message}");
                Logger.OutputBearingToken(Session.AccessTokenEntity.AccessToken).OutputConsole().OutputScreenshot();
                throw;
            }

        }
    }
}