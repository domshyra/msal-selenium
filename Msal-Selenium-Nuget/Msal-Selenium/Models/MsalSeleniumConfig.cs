using Microsoft.Extensions.Configuration;

namespace Msal_Selenium.Models
{
    /// <summary>
    /// Represents the configuration settings required for MSAL authentication.
    /// </summary>
    public class MsalSeleniumConfig
    {
        /// <summary>
        /// Gets the client Id used to identify the application to MSAL.
        /// </summary>
        public string ClientId { get; init; }

        /// <summary>
        /// Gets the client secret used for confidential client authentication in MSAL.
        /// </summary>
        public string ClientSecret { get; init; }

        /// <summary>
        /// An optional property that gets the client Id used to access Azure Key Vault via MSAL.
        /// </summary>
        public string? KeyVaultClientId { get; init; }

        /// <summary>
        /// An optional property that gets the Azure Key Vault URL for secret retrieval using MSAL.
        /// </summary>
        public string? KeyVaultUrl { get; init; }

        /// <summary>
        /// Gets the Azure Active Directory tenant Id for MSAL authentication.
        /// </summary>
        public string TenantId { get; init; }

        /// <summary>
        /// Gets the scopes required for MSAL token acquisition.
        /// </summary>
        /// <remarks> The following scopes are already added for you: "offline_access, openid, profile, and email". and they are the default scopes.</remarks>
        /// <example>
        /// For Microsoft Graph API, scopes might be: new[] { "User.Read", "Mail.Read" }
        /// </example>
        /// <returns>
        /// An array of scopes formatted as "{clientId}/{scope}" with the default scopes.
        /// </returns>
        public string[] Scopes { get; init; }

        private readonly string[] _defaultScopes = ["offline_access", "openid", "profile", "email"];

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalSeleniumConfig"/> class with the specified configuration settings.
        /// Used because when doing this normally having an init call will add params twice 
        /// </summary>
        /// <param name="configBuilder"></param>
        /// <exception cref="ArgumentNullException"></exception>
        public MsalSeleniumConfig(IConfigurationRoot configBuilder)
        {
            ClientId = configBuilder["MsalConfig:ClientId"] ?? throw new ArgumentNullException(nameof(ClientId));
            ClientSecret = configBuilder["MsalConfig:ClientSecret"] ?? throw new ArgumentNullException(nameof(ClientSecret));
            TenantId = configBuilder["MsalConfig:TenantId"] ?? throw new ArgumentNullException(nameof(TenantId));
            KeyVaultClientId = configBuilder["MsalConfig:KeyVaultClientId"];
            KeyVaultUrl = configBuilder["MsalConfig:KeyVaultUrl"];
            Scopes = InitScopes(configBuilder.GetSection("MsalConfig:Scopes").Get<string[]>(), ClientId);
        }
        /// <summary>
        /// Initializes a new instance of the <see cref="MsalSeleniumConfig"/> class with the specified configuration settings.
        /// </summary>
        /// <param name="clientId">The client Id used to identify the application to MSAL.</param>
        /// <param name="clientSecret">The client secret used for confidential client authentication in MSAL.</param>
        /// <param name="tenantId">The Azure Active Directory tenant Id for MSAL authentication.</param>
        /// <param name="scopes">The scopes required for MSAL token acquisition.</param>
        /// <param name="keyVaultClientId">Optional client Id used to access Azure Key Vault via MSAL.</param>
        /// <param name="keyVaultUrl">Optional Azure Key Vault URL for secret retrieval using MSAL.</param>
        public MsalSeleniumConfig(string clientId, string clientSecret, string tenantId, string[] scopes, string? keyVaultClientId = null, string? keyVaultUrl = null)
        {
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            TenantId = tenantId ?? throw new ArgumentNullException(nameof(tenantId));
            ClientSecret = clientSecret ?? throw new ArgumentNullException(nameof(clientSecret));
            KeyVaultClientId = keyVaultClientId;
            KeyVaultUrl = keyVaultUrl;
            Scopes = InitScopes(scopes, clientId);
        }

        private string[] InitScopes(string[]? scopes, string _clientId)
        {
            List<string> msalScopes = [];
            if (scopes != null && scopes.Length > 0)
            {
                msalScopes = [.. scopes.Select(scope => $"{_clientId}/{scope}")];
            }

            return msalScopes.Count > 0 ? [.. msalScopes, .. _defaultScopes] : _defaultScopes;
        }
    }
}