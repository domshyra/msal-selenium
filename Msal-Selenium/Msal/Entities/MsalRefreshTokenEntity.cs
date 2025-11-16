namespace Msal_Selenium.Msal.Entities
{
    public class MsalRefreshTokenEntity : MsalEnvironment
    {
        /// <summary>
        /// The refresh token string used for authentication.
        /// </summary>
        /// <value>The refresh token.</value>
        /// <remarks>This needs to be secret and not RefreshToken</remarks>
        public string Secret { get; set; }
        public string ExpiresOn { get; set; }
        public string ClientId { get; set; }
        public string CredentialType { get; } = "RefreshToken";

        public MsalRefreshTokenEntity() { }

        public MsalRefreshTokenEntity(string refreshToken, int expiresIn, string clientId)
        {
            Secret = refreshToken ?? throw new ArgumentNullException(nameof(refreshToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            ExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + expiresIn}";
        }

        public bool IsExpired()
        {
            long expiresOnUnixTime = long.Parse(ExpiresOn);
            return DateTimeOffset.UtcNow.ToUnixTimeSeconds() > expiresOnUnixTime;
        }
    }
}