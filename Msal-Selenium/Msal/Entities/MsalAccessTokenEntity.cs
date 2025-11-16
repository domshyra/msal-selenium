namespace Msal_Selenium.Msal.Entities
{
    public class MsalAccessTokenEntity
    {
        // Properties for access token entity
        public string AccessToken { get; set; }
        public string CachedAt { get; }
        public string ClientId { get; set; }
        public string CredentialType { get; } = "AccessToken";
        public string ExpiresOn { get; set; }
        public string ExtendedExpiresOn { get; }
        public string RefreshToken { get; set; }
        public string Target { get; set; }
        public string TokenType { get; } = "Bearer";
        public string Realm { get; set; }
        public string Environment { get; } = "login.windows.net";


        // Constructor
        public MsalAccessTokenEntity(string accessToken, int expiresIn, int extExpiresIn,
            string clientId, string realm, string[] scopes)
        {
            CachedAt = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";
            ExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + expiresIn}";
            ExtendedExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + extExpiresIn}";
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
            AccessToken = accessToken ?? throw new ArgumentNullException(nameof(accessToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            Target = string.Join(" ", scopes.Select(s => s.ToLower()));

        }


        public bool IsExpired()
        {
            return DateTimeOffset.UtcNow.ToUnixTimeSeconds() > long.Parse(ExpiresOn);
        }

        // Optional: Add methods for token validation, expiration, etc.
    }
}