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

    }
}