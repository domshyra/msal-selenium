namespace Msal_Selenium.Msal.Entities
{
    /// <summary>
    /// This represents an access token entity used by MSAL for authentication.
    /// </summary>
    public class MsalAccessTokenEntity : MsalEnvironment
    {
        /// <summary>
        /// The access token string used for authentication.
        /// </summary>
        /// <value>The access token.</value>
        /// <remarks>This needs to be secret and not AccessToken</remarks>
        public string Secret { get; set; }

        /// <summary>
        /// The timestamp when the token was cached.
        /// </summary>
        public string CachedAt { get; }

        /// <summary>
        /// The client Id associated with the token.
        /// </summary>
        public string ClientId { get; set; }

        /// <summary>
        /// The type of credential, which is always "AccessToken".
        /// </summary>
        public string CredentialType { get; } = "AccessToken";

        /// <summary>
        /// The expiration time of the token in Unix time seconds.
        /// </summary>
        public string ExpiresOn { get; set; }

        /// <summary>
        /// The extended expiration time of the token in Unix time seconds.
        /// </summary>
        public string ExtendedExpiresOn { get; }

        /// <summary>
        /// The refresh token associated with the access token.
        /// </summary>
        public string RefreshToken { get; set; }

        /// <summary>
        /// The target scopes for which the token is valid.
        /// </summary>
        public string Target { get; set; }

        /// <summary>
        /// The type of token, which is always "Bearer".
        /// </summary>
        public string TokenType { get; } = "Bearer";

        /// <summary>
        /// The realm associated with the token.
        /// </summary>
        public string Realm { get; set; }

        // Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="MsalAccessTokenEntity"/> class.
        /// </summary>
        /// <param name="accessToken">The access token string.</param>
        /// <param name="expiresIn">The number of seconds until the token expires.</param>
        /// <param name="extExpiresIn">The number of seconds until the token's extended expiration.</param>
        /// <param name="clientId">The client Id associated with the token.</param>
        /// <param name="realm">The realm associated with the token.</param>
        /// <param name="scopes">The scopes for which the token is valid.</param>
        /// <param name="refreshToken">The refresh token.</param>
        public MsalAccessTokenEntity(string accessToken, int expiresIn, int extExpiresIn,
            string clientId, string realm, string[] scopes, string refreshToken)
        {
            CachedAt = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";
            ExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + expiresIn}";
            ExtendedExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + extExpiresIn}";
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
            Secret = accessToken ?? throw new ArgumentNullException(nameof(accessToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            Target = string.Join(" ", scopes.Select(s => s.ToLower()));
            RefreshToken = refreshToken ?? throw new ArgumentNullException(nameof(refreshToken));
        }

        /// <summary>
        /// Determines whether the token is expired.
        /// </summary>
        /// <returns><c>true</c> if the token is expired; otherwise, <c>false</c>.</returns>
        public bool IsExpired()
        {
            return DateTimeOffset.UtcNow.ToUnixTimeSeconds() > long.Parse(ExpiresOn);
        }
    }
}