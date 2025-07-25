using System.IdentityModel.Tokens.Jwt;
using Msal_Selenium.Msal.Entities;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using OpenQA.Selenium;

namespace Msal_Selenium.Msal.Services
{
    public class MsalAuthenticator
    {

        private readonly string _clientId;
        private readonly string _clientSecret;
        private readonly string _keyVaultClientId;
        private readonly string _keyVaultUrl;
        private readonly string _tenantId;
        private readonly string[] _scopes;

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

        public MsalAuthenticator(MsalConfig config)
        {
            _ = config ?? throw new ArgumentNullException(nameof(config));
            // msal config will throw ArgumentNullException if any of the required properties are null
            _clientId = config.ClientId;
            _clientSecret = config.ClientSecret;
            _tenantId = config.TenantId;
            _scopes = config.Scopes;
            _keyVaultClientId = config.KeyVaultClientId ?? string.Empty;
            _keyVaultUrl = config.KeyVaultUrl ?? string.Empty;
        }

        /// <summary>
        /// Authenticates multiple users using the provided web driver and user dictionary, returning a dictionary of user sessions.
        /// <example>
        /// <code>
        /// WebDriverFactory driver = new();
        /// IWebDriver webDriver = driver.Webdriver;
        /// var authenticator = new MsalAuthenticator(config);
        /// var sessions = await authenticator.AuthenticateUsersAsync(driver, DefaultUserDictionary.GetUserCredentials());
        ///     foreach (var session in sessions)
        ///     {
        ///         Console.WriteLine($"User: {session.Key}, AccessToken: {session.Value.AccessTokenEntity.AccessToken}");
        ///     }
        /// </code>
        /// </example>
        /// </summary>
        /// <param name="driver">The Selenium web driver instance.</param>
        /// <param name="userDictionary">A dictionary containing usernames as keys and passwords as values.</param>
        /// <returns>A dictionary mapping usernames to their corresponding MSAL sessions.</returns>

        public async Task<Dictionary<string, MsalSession>> AuthenticateUsersAsync(IWebDriver driver, Dictionary<string, string> userDictionary)
        {
            ArgumentNullException.ThrowIfNull(driver);
            ArgumentNullException.ThrowIfNull(userDictionary);

            if (userDictionary.Count == 0)
            {
                throw new ArgumentException("User dictionary cannot be empty.");
            }

            var tasks = userDictionary.Select(async userDictionaryItem =>
            {
                VerifyUsernameIsKeyAndPasswordIsValue(userDictionaryItem);
                using HttpClient client = new();
                MsalSession session = await GetMsalSessionAsync(client, userDictionaryItem.Key, userDictionaryItem.Value);
                return new KeyValuePair<string, MsalSession>(userDictionaryItem.Key, session);
            });

            var results = await Task.WhenAll(tasks);
            return results.ToDictionary(r => r.Key, r => r.Value);
        }
        /// <summary>
        /// Sets the MSAL session data in the web browser's session storage.
        /// This allows the MSAL session to be accessed by the web application running in the browser.
        /// <remarks>
        /// This method is typically used after successfully authenticating a user to store their session data in the browser.
        /// The session data includes access token, account information, ID token, and refresh token.
        /// </remarks>
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="session"></param>
        public static void SetWebBrowserSessionStorage(IWebDriver driver, MsalSession session)
        {
            ArgumentNullException.ThrowIfNull(driver);
            ArgumentNullException.ThrowIfNull(session);

            if (session.IsValidSession() == false)
            {
                throw new InvalidOperationException("The provided MsalSession is not valid.");
            }

            //TODO! add to the readme that this is what it's looking for for troubleshooting and for the MSAL code you need in JS/TS
            SetSessionStorageItem(driver, "seleniumAccessTokenKey", session.AccessTokenEntity);
            SetSessionStorageItem(driver, "seleniumAccountKey", session.AccountEntity);
            SetSessionStorageItem(driver, "seleniumIdTokenKey", session.IdTokenEntity);
            SetSessionStorageItem(driver, "seleniumRefreshTokenKey", session.RefreshTokenEntity);
        }

        private async Task<MsalSession> GetMsalSessionAsync(HttpClient client, string username, string password)
        {
            ArgumentNullException.ThrowIfNull(client);
            ArgumentNullException.ThrowIfNull(username);
            ArgumentNullException.ThrowIfNull(password);
            MsalToken token = await GetMsalTokenAsync(client, username, password);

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

            var accessTokenEntity = new MsalAccessTokenEntity(
                token.AccessToken,
                token.ExpiresIn,
                token.ExtExpiresIn,
                _clientId,
                realm,
                _scopes);

            var idTokenEntity = new MsalIdTokenEntity(
                            token.IdToken,
                            _clientId,
                            realm);

            var accountEntity = new MsalAccountEntity(
                idToken,
                localAccountId,
                realm,
                preferredUsername,
                name);

            var refreshTokenEntity = new MsalRefreshTokenEntity(token.RefreshToken,
            token.ExpiresIn,
            _clientId);

            var session = new MsalSession(_tenantId, _clientId, _scopes,
                accessTokenEntity, accountEntity, idTokenEntity, refreshTokenEntity);
            return session;
        }

        //TODO make a way to test this in a console app
        private async Task<MsalToken> GetMsalTokenAsync(HttpClient client, string username, string password)
        {
            var headers = new Dictionary<string, string>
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
                Content = new FormUrlEncodedContent(headers)
            };
            if (client.Timeout == TimeSpan.Zero)
            {
                client.Timeout = TimeSpan.FromSeconds(30); // Set a default timeout if not specified //TODO: make this configurable
            }

            HttpResponseMessage response = await client.SendAsync(request);
            response.EnsureSuccessStatusCode();

            string jsonResponse = await response.Content.ReadAsStringAsync();
            if (!response.IsSuccessStatusCode)
            {
                var definition = new { error_description = "" };
                var jsonObj = JsonConvert.DeserializeAnonymousType(jsonResponse, definition);
                throw new HttpRequestException($"Failed to acquire token: {response.StatusCode} \r {response.ReasonPhrase} \r {jsonObj?.error_description}");
            }

            return JsonConvert.DeserializeObject<MsalToken>(jsonResponse) ?? throw new InvalidOperationException("Failed to deserialize MsalToken from response.");
        }



        /// <summary>
        /// Sets a session storage item in the browser using JavaScript.
        /// </summary>
        /// <param name="driver"></param>
        /// <param name="key"></param>
        /// <param name="value"></param> <summary>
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
        /// Checks the userDictionaryItem to ensure the username is the key and password is the value.
        /// Throws an exception if the username does not contain '@' or if the password is null or empty.
        /// This is to ensure that the userDictionaryItem is in the correct format for MSAL authentication
        /// </summary>
        /// <param name="userDictionaryItem"></param>
        /// <returns></returns>
        private static bool VerifyUsernameIsKeyAndPasswordIsValue(KeyValuePair<string, string> userDictionaryItem)
        {
            if (!userDictionaryItem.Key.Contains('@', StringComparison.OrdinalIgnoreCase))
            {
                throw new ArgumentException("Username must contain '@' character.");
            }
            if (string.IsNullOrWhiteSpace(userDictionaryItem.Value))
            {
                throw new ArgumentException("Password cannot be null or empty.");
            }
            return true;
        }
    }
}