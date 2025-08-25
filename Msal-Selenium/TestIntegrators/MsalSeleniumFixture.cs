using Microsoft.Extensions.Configuration;
using Msal_Selenium.Constants;
using Msal_Selenium.Models;
using Msal_Selenium.Msal.Entities;
using Msal_Selenium.Msal.Services;

namespace Msal_Selenium.TestIntegrators
{
    /// <summary>
    /// Fixture for testing MSAL Selenium integration. This is for xUnit tests.
    /// </summary>
    public class MsalSeleniumFixture : IDisposable
    {
        protected static HttpClient DefaultHttpClient;
        protected MsalSeleniumConfig Config { get; private set; }
        /// <summary>
        /// Initializes a new instance of the <see cref="MsalSeleniumFixture"/> class with the specified MSAL configuration and sets the user sessions with authenticated tokens
        /// </summary>
        /// <value></value>
        protected MsalAuthenticator Authenticator { get; private set; }

        /// <summary>
        /// Dictionary to hold user sessions with authenticated tokens.
        /// </summary>
        /// <returns></returns>
        public Dictionary<string, MsalSession> Sessions { get; private set; } = new();

        /// <summary>
        /// Indicates whether there are any authenticated sessions available.
        /// </summary>
        public bool IsAuthenticated => Sessions.SelectMany(kv => kv.Value?.AccessTokenEntity != null ? new[] { kv } : []).Any();

        public MsalSeleniumFixture(string configFilePath = "appsettings.json", HttpClient? client = null)
        {
            if (client == null)
            {
                DefaultHttpClient = new HttpClient
                {
                    Timeout = TimeSpan.FromSeconds(WaitTimer.PageLoadWaitTime)
                };
            }
            var clientToUser = client ?? DefaultHttpClient;
            IConfigurationBuilder configBuilder = new ConfigurationBuilder()
                                .SetBasePath(AppContext.BaseDirectory)
                                .AddJsonFile(configFilePath, optional: false);
            var configuration = configBuilder.Build();
            var user = configuration.GetSection("Users");

            var userCredentials = UserDictionary.InitializeFromConfig(user);
            SetClassPropertiesAsync(clientToUser, new MsalSeleniumConfig(configuration), userCredentials).Wait();
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalSeleniumFixture"/> class with the specified MSAL configuration.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="config">The MSAL configuration to use.</param>
        public MsalSeleniumFixture(HttpClient client, MsalSeleniumConfig config)
        {
            SetClassPropertiesAsync(client, config).Wait();
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalSeleniumFixture"/> class with the specified MSAL configuration and sets the user sessions with authenticated tokens
        /// </summary>
        /// <param name="client"></param>
        /// <param name="config">The MSAL configuration to use.</param>
        /// <param name="userCredentials">User credentials for authentication.</param>
        public MsalSeleniumFixture(HttpClient client, MsalSeleniumConfig config, UserDictionary userCredentials)
        {
            SetClassPropertiesAsync(client, config, userCredentials).Wait();
        }

        private async Task SetClassPropertiesAsync(HttpClient client, MsalSeleniumConfig config, UserDictionary? userCredentials = null)
        {
            Config = config ?? throw new ArgumentNullException(nameof(config));
            Authenticator = new MsalAuthenticator(client, Config);
            Sessions = userCredentials != null ? await InitializeSessionsAsync(userCredentials) : [];
        }

        /// <summary>
        /// Initializes user sessions asynchronously using the provided user credentials.
        /// </summary>
        /// <param name="userCredentials">The user credentials for authentication.</param>
        /// <returns>A dictionary containing user sessions with authenticated tokens.</returns>
        public async Task<Dictionary<string, MsalSession>> InitializeSessionsAsync(UserDictionary userCredentials)
        {
            if (Authenticator == null)
            {
                throw new InvalidOperationException("Authenticator is not initialized.");
            }
            var sessions = await Authenticator.AuthenticateUsersAsync(userCredentials);
            return sessions;
        }

        /// <summary>
        /// Gets the session for a specific user by username.
        /// </summary>
        /// <param name="username"></param>
        /// <returns>The MsalSession associated with the specified username.</returns>
        /// <exception cref="KeyNotFoundException">Thrown if no session is found for the specified username.</exception>
        /// <exception cref="InvalidOperationException">Thrown if the session for the specified username is null.</exception>
        public MsalSession GetSessionForUser(string username)
        {
            if (Sessions.TryGetValue(username, out var session))
            {
                if (session == null)
                {
                    throw new InvalidOperationException($"Session for user: {username} is null.");
                }
                return session;
            }
            throw new KeyNotFoundException($"No session found for user: {username}");
        }

        /// <summary>
        /// Cleans up resources used by the fixture.
        /// </summary>
        public void Dispose()
        {
            // Clean up resources here if needed
            DefaultHttpClient?.Dispose();
            Sessions.Clear();
        }
    }
}