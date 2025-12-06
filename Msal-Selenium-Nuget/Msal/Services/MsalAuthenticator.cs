using System.IdentityModel.Tokens.Jwt;
using Msal_Selenium.Models;
using Msal_Selenium.Msal.Entities;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using OpenQA.Selenium;

namespace Msal_Selenium.Msal.Services
{
    /// <summary>
    /// Provides authentication services using MSAL and Selenium for automated browser-based login flows.
    /// </summary>
    public class MsalAuthenticator
    {
        private readonly string _clientId;
        private readonly string _clientSecret;
        private readonly string _keyVaultClientId;
        private readonly string _keyVaultUrl;
        private readonly string _tenantId;
        private readonly string[] _scopes;
        private readonly HttpClient _httpClient;
        /// <summary>
        /// Key for the Id token in session storage.
        /// </summary>
        public static readonly string SELENIUM_ID_TOKEN_KEY = "seleniumIdTokenKey";
        /// <summary>
        /// Key for the account information in session storage.
        /// </summary>
        public static readonly string SELENIUM_ACCOUNT_KEY = "seleniumAccountKey";
        /// <summary>
        /// Key for the access token in session storage.
        /// </summary>
        public static readonly string SELENIUM_ACCESS_TOKEN_KEY = "seleniumAccessTokenKey";
        /// <summary>
        /// Key for the refresh token in session storage.
        /// </summary>
        public static readonly string SELENIUM_REFRESH_TOKEN_KEY = "seleniumRefreshTokenKey";

        //TODO! add configurable timeout for the HttpClient
        //TODO! add configurable names for the session storage keys

        /// <summary>
        /// Authority header for the Microsoft Identity platform.
        /// </summary>
        private string Authority => $"https://login.microsoftonline.com/{_tenantId}";
        /// <summary>
        /// Authority header for the Microsoft Identity platform with admin consent.
        /// </summary>
        private string AuthorityWithAdminConsent => $"{Authority}/adminconsent?client_id={_clientId}";
        /// <summary>
        /// If we are using Key Vault for secrets.
        /// </summary>
        private bool UseKeyVault => !string.IsNullOrEmpty(_keyVaultUrl) && !string.IsNullOrEmpty(_keyVaultClientId);
        private string TokenUrl => $"{Authority}/oauth2/v2.0/token";

        /// <summary>
        /// Gets a value indicating whether HTTP request should be shown as a curl request when testing the connection.
        /// </summary>
        public bool ShowCurl { get; private set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalAuthenticator"/> class with the specified MSAL configuration.
        /// </summary>
        /// <param name="config">The MSAL configuration containing client Id, client secret, tenant Id, scopes, and optional Key Vault settings.</param>
        /// <param name="client">The HTTP client used for making requests to the MSAL service.</param>
        public MsalAuthenticator(HttpClient client, MsalSeleniumConfig config)
        {
            _ = config ?? throw new ArgumentNullException(nameof(config));
            _httpClient = client ?? throw new ArgumentNullException(nameof(client));
            // msal config will throw ArgumentNullException if any of the required properties are null
            _scopes = config.Scopes;
            _keyVaultClientId = config.KeyVaultClientId ?? string.Empty;
            _keyVaultUrl = config.KeyVaultUrl ?? string.Empty;

            //TODO! set up KV in constructor to pull values for configs 
            // if (UseKeyVault)
            // {
            //     InitializeKeyVault();
            // }

            _clientId = config.ClientId;
            _clientSecret = config.ClientSecret;
            _tenantId = config.TenantId;
        }
        #region Public Methods
        // private void InitializeKeyVault(IConfigurationBuilder configurationBuilder)
        // {
        //     //TODO! implement Key Vault initialization logic here if needed
        //     // This could include setting up authentication to Key Vault, retrieving secrets, adding all the necessary configs
        //     Uri vaultUri = new(_keyVaultUrl);
        //     DefaultAzureCredentialOptions credentialOptions = new()
        //     {
        //         ManagedIdentityClientId = _keyVaultClientId
        //     };
        //     configurationBuilder.AddAzureKeyVault(vaultUri, new DefaultAzureCredential(credentialOptions));

        // }

        /// <summary>
        /// Authenticates multiple users using the provided web driver and user dictionary, returning a dictionary of user sessions.
        /// <example>
        /// <code>
        /// WebDriverFactory driver = new();
        /// IWebDriver webDriver = driver.Webdriver;
        /// var authenticator = new MsalAuthenticator(config);
        /// var sessions = await authenticator.AuthenticateUsersAsync(driver, UserDictionary.GetUserCredentials());
        ///     foreach (var session in sessions)
        ///     {
        ///         Console.WriteLine($"User: {session.Key}, AccessToken: {session.Value.AccessTokenEntity.AccessToken}");
        ///     }
        /// </code>
        /// </example>
        /// </summary>
        /// <param name="userDictionary">A dictionary containing usernames as keys and passwords as values.</param>
        /// <returns>A dictionary mapping usernames to their corresponding MSAL sessions.</returns>

        public async Task<Dictionary<string, MsalSession>> AuthenticateUsersAsync(UserDictionary userDictionary)
        {
            ArgumentNullException.ThrowIfNull(userDictionary);

            if (userDictionary.Credentials.Count == 0)
            {
                throw new ArgumentException("User dictionary cannot be empty.");
            }

            var tasks = userDictionary.Credentials.Select(async userDictionaryItem =>
            {
                var (username, password) = userDictionaryItem;
                CheckUsernameAndPassword(username, password);
                MsalSession session = await GetMsalSessionAsync(username, password);
                return new KeyValuePair<string, MsalSession>(username, session);
            });

            var results = await Task.WhenAll(tasks);
            //this will take our user key so that way we don't need to reference it by the actual username
            return results
                .ToDictionary(r => userDictionary.Dictionary
                .FirstOrDefault(pair => string.Equals(pair.Value, r.Key, StringComparison.OrdinalIgnoreCase))
                .Key, r => r.Value);
        }
        /// <summary>
        /// Sets the MSAL session data in the web browser's session storage.
        /// This allows the MSAL session to be accessed by the web application running in the browser.
        /// <remarks>
        /// This method is typically used after successfully authenticating a user to store their session data in the browser.
        /// The session data includes access token, account information, Id token, and refresh token.
        /// </remarks>
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="session"></param>
        public static void SetWebDriverSessionStorage(IWebDriver driver, MsalSession session)
        {
            ArgumentNullException.ThrowIfNull(driver);
            if (session.IsValidSession() == false)
            {
                throw new InvalidOperationException("The provided MsalSession is not valid.");
            }

            //TODO! add to the readme that this is what it's looking for for troubleshooting and for the MSAL code you need in JS/TS
            SetSessionStorageItem(driver, SELENIUM_ACCESS_TOKEN_KEY, session.AccessTokenEntity);
            SetSessionStorageItem(driver, SELENIUM_ACCOUNT_KEY, session.AccountEntity);
            SetSessionStorageItem(driver, SELENIUM_ID_TOKEN_KEY, session.IdTokenEntity);
            SetSessionStorageItem(driver, SELENIUM_REFRESH_TOKEN_KEY, session.RefreshTokenEntity);
        }

        /// <summary>
        /// Retrieves a value from the WebDriver's session storage.
        /// </summary>
        /// <param name="driver">The WebDriver instance.</param>
        /// <param name="key">The key of the session storage item to retrieve.</param>
        /// <returns>The value associated with the specified key in session storage.</returns>
        public static string GetWebDriverSessionStorage(IWebDriver driver, string key)
        {
            IJavaScriptExecutor jsExecutor = (IJavaScriptExecutor)driver;
            return (jsExecutor.ExecuteScript($"return window.sessionStorage.getItem('{key}');") as string) ?? string.Empty;
        }

        /// <summary>
        /// This method is for testing the connection to the MSAL service.
        /// </summary>
        /// <param name="username"></param>
        /// <param name="password"></param>
        /// <param name="returnSession">If true, returns the MSAL session as a JSON string.</param>
        /// <param name="showHeaders">optional flag to return the session</param>
        /// <returns></returns>
        public (MsalToken token, string curlRequest) TestConnection(string username, string password, bool returnSession = false, bool showHeaders = false)
        {
            if (showHeaders)
            {
                this.ShowCurl = true;
            }
            if (returnSession)
            {
                MsalSession session = GetMsalSessionAsync(username, password).GetAwaiter().GetResult();
                Console.WriteLine(JsonConvert.SerializeObject(session, new JsonSerializerSettings
                {
                    ContractResolver = new CamelCasePropertyNamesContractResolver(),
                    NullValueHandling = NullValueHandling.Ignore
                }));
            }
            return GetMsalTokenAsync(username, password).GetAwaiter().GetResult();
        }
        #endregion

        #region Private Methods

        /// <summary>
        /// Retrieves an MSAL session asynchronously using the provided username and password.
        /// </summary>
        /// <param name="username"></param>
        /// <param name="password"></param>
        /// <returns></returns>
        private async Task<MsalSession> GetMsalSessionAsync(string username, string password)
        {
            CheckUsernameAndPassword(username, password);
            (MsalToken token, string curl) = await GetMsalTokenAsync(username, password);

            MsalSession session = ParseMsalToken(token);

            return session;
        }

        /// <summary>
        /// Parses the MSAL token and creates a MsalSession object.
        /// </summary>
        /// <param name="token"></param>
        /// <returns></returns>
        private MsalSession ParseMsalToken(MsalToken token)
        {
            if (token == null || token.IdToken == null || token.AccessToken == null)
            {
                throw new ArgumentNullException(nameof(token));
            }
            JwtSecurityToken? idToken = new(token.IdToken);
            string? localAccountId = idToken.Claims.FirstOrDefault(c => c.Type == "oid")?.Value
                    ?? idToken.Claims.First(c => c.Type == "sid").Value;
            string? realm = idToken.Claims.First(c => c.Type == "tid").Value;
            string? preferredUsername = idToken.Claims.First(c => c.Type == "preferred_username").Value;
            string? name = idToken.Claims.First(c => c.Type == "name").Value;

            var accessTokenEntity = new MsalAccessTokenEntity(token.AccessToken, token.ExpiresIn, token.ExtExpiresIn, _clientId, realm, _scopes, token.RefreshToken);
            var idTokenEntity = new MsalIdTokenEntity(token.IdToken, _clientId, realm);
            var accountEntity = new MsalAccountEntity(idToken, localAccountId, realm, preferredUsername, name, _clientId);
            var refreshTokenEntity = new MsalRefreshTokenEntity(token.RefreshToken, token.ExpiresIn, _clientId);

            return new MsalSession(_tenantId, _clientId, _scopes, accessTokenEntity, accountEntity, idTokenEntity, refreshTokenEntity);
        }

        private async Task<(MsalToken token, string curl)> GetMsalTokenAsync(string username, string password)
        {
            ArgumentNullException.ThrowIfNull(_httpClient);
            string requestCurl = string.Empty;
            var content = new Dictionary<string, string>
            {
                ["grant_type"] = "password",
                ["client_id"] = _clientId,
                ["client_secret"] = _clientSecret,
                ["scope"] = string.Join(" ", _scopes),
                ["username"] = username,
                ["password"] = password
            };
            HttpRequestMessage? request = new(HttpMethod.Post, TokenUrl)
            {
                Content = new FormUrlEncodedContent(content)
            };
            if (_httpClient.Timeout == TimeSpan.Zero)
            {
                _httpClient.Timeout = TimeSpan.FromSeconds(30); // Set a default timeout if not specified //TODO: make this configurable
            }

            HttpResponseMessage response = await _httpClient.SendAsync(request);

            string jsonResponse = await response.Content.ReadAsStringAsync();
            requestCurl = ParseCurl(requestCurl, content);
            if (!response.IsSuccessStatusCode)
            {
                var definition = new { error_description = "" };
                var jsonObj = JsonConvert.DeserializeAnonymousType(jsonResponse, definition);

                throw new HttpRequestException($"Failed to acquire token: {response.ReasonPhrase} \r {jsonObj?.error_description} \n\r {requestCurl}");
            }

            return (JsonConvert.DeserializeObject<MsalToken>(jsonResponse) ?? throw new InvalidOperationException("Failed to deserialize MsalToken from response."), requestCurl);
        }

        private string ParseCurl(string requestCurl, Dictionary<string, string> content)
        {
            if (ShowCurl)
            {
                requestCurl = $"curl -X POST {TokenUrl} \\\n";
                requestCurl += "  -H \"Content-Type: application/x-www-form-urlencoded\" \\\n";
                requestCurl += "  -H \"Accept: application/json\" \\\n";
                if (content != null && content.Count > 0)
                {
                    requestCurl += " \\\n  -d \"grant_type=password\"";
                    requestCurl += $" \\\n  -d \"client_id={content["client_id"]}\"";
                    requestCurl += $" \\\n  -d \"client_secret={content["client_secret"]}\"";
                    requestCurl += $" \\\n  -d \"scope={string.Join(" ", _scopes)}\"";
                    requestCurl += $" \\\n  -d \"username={content["username"]}\"";
                    requestCurl += " \\\n  -d \"password=***\"";
                }
            }
            return requestCurl;
        }

        /// <summary>
        /// Sets a session storage item in the browser using JavaScript.
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="key"></param>
        /// <param name="value"></param>
        private static void SetSessionStorageItem(IWebDriver driver, string key, object value)
        {
            string json = JsonConvert.SerializeObject(value, new JsonSerializerSettings
            {
                ContractResolver = new CamelCasePropertyNamesContractResolver(),
                NullValueHandling = NullValueHandling.Ignore
            });

            IJavaScriptExecutor js = (IJavaScriptExecutor)driver;

            js.ExecuteScript($"window.sessionStorage.setItem('{key}', '{json}')");
        }

        /// <summary>
        /// Helper method to check if the username and password are valid.
        /// Currently checks if username contains '@' and if password is not null or empty.
        /// </summary>
        /// <param name="username"></param>
        /// <param name="password"></param>
        private static void CheckUsernameAndPassword(string username, string password)
        {
            ArgumentNullException.ThrowIfNull(username);
            ArgumentNullException.ThrowIfNull(password);

            if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
            {
                throw new ArgumentException("Username and password cannot be null or empty.");
            }
            if (!username.Contains('@', StringComparison.OrdinalIgnoreCase))
            {
                throw new ArgumentException("Username must contain '@' character., username provided was: " + username);
            }
            if (string.IsNullOrWhiteSpace(password))
            {
                throw new ArgumentException("Password cannot be null or empty.");
            }
        }

        #endregion
    }
}