namespace Msal_Selenium.Msal.Entities
{
    /// <summary>
    /// Represents an MSAL refresh token entity used for authentication.
    /// </summary>
    public class MsalRefreshTokenEntity : MsalEnvironment
    {
        /// <summary>
        /// The refresh token string used for authentication.
        /// </summary>
        /// <value>The refresh token.</value>
        /// <remarks>This needs to be secret and not RefreshToken</remarks>
        public string Secret { get; set; }

        /// <summary>
        /// The expiration time of the refresh token in Unix time seconds.
        /// </summary>
        public string ExpiresOn { get; set; }

        /// <summary>
        /// The client Id associated with the refresh token.
        /// </summary>
        public string ClientId { get; set; }

        /// <summary>
        /// The type of credential, which is always "RefreshToken".
        /// </summary>
        public string CredentialType { get; } = "RefreshToken";

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalRefreshTokenEntity"/> class.
        /// </summary>
        /// <param name="refreshToken">The refresh token string.</param>
        /// <param name="expiresIn">The time in seconds until the token expires.</param>
        /// <param name="clientId">The client Id associated with the token.</param>
        /// <exception cref="ArgumentNullException">
        /// Thrown if <paramref name="refreshToken"/> or <paramref name="clientId"/> is null.
        /// </exception>
        public MsalRefreshTokenEntity(string refreshToken, int expiresIn, string clientId)
        {
            Secret = refreshToken ?? throw new ArgumentNullException(nameof(refreshToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            ExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + expiresIn}";
        }

        /// <summary>
        /// Determines whether the refresh token has expired.
        /// </summary>
        /// <returns><c>true</c> if the token has expired; otherwise, <c>false</c>.</returns>
        public bool IsExpired()
        {
            long expiresOnUnixTime = long.Parse(ExpiresOn);
            return DateTimeOffset.UtcNow.ToUnixTimeSeconds() > expiresOnUnixTime;
        }
    }
}