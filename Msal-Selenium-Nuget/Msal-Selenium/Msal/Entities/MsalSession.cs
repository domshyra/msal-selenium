namespace Msal_Selenium.Msal.Entities
{
    /// <summary>
    /// The MSAL session containing all necessary token and account entities for msal authentication.
    /// </summary>
    public class MsalSession : MsalEnvironment
    {
        /// <summary>
        /// Gets or sets the access token entity used for the msal-selenium page to auth via msal.
        /// </summary>
        public MsalAccessTokenEntity AccessTokenEntity { get; set; }

        /// <summary>
        /// Gets or sets the account entity used for the msal-selenium page to auth via msal.
        /// </summary>
        public MsalAccountEntity AccountEntity { get; set; }

        /// <summary>
        /// Gets or sets the Id token entity used for the msal-selenium page to auth via msal.
        /// </summary>
        public MsalIdTokenEntity IdTokenEntity { get; set; }

        /// <summary>
        /// Gets or sets the refresh token entity used for the msal-selenium page to auth via msal.
        /// </summary>
        public MsalRefreshTokenEntity RefreshTokenEntity { get; set; }

        /// <summary>
        /// Gets or sets the access token key.
        /// </summary>
        public string AccessTokenKey { get; set; }

        /// <summary>
        /// Gets or sets the account key.
        /// </summary>
        public string AccountKey { get; set; }

        /// <summary>
        /// Gets or sets the Id token key.
        /// </summary>
        public string IdTokenKey { get; set; }

        /// <summary>
        /// Gets or sets the refresh token key.
        /// </summary>
        public string RefreshTokenKey { get; set; }

        /// <summary>
        /// Gets the tenant Id.
        /// </summary>
        public string TenantId { get; }

        /// <summary>
        /// Gets the client Id.
        /// </summary>
        public string ClientId { get; }

        /// <summary>
        /// Constructor for MsalSession.
        /// </summary>
        /// <param name="tenantId">The tenant Id.</param>
        /// <param name="clientId">The client Id.</param>
        /// <param name="scopes">The scopes for the session.</param>
        /// <param name="accessTokenEntity">The access token entity.</param>
        /// <param name="accountEntity">The account entity.</param>
        /// <param name="idTokenEntity">The Id token entity.</param>
        /// <param name="refreshTokenEntity">The refresh token entity.</param>
        public MsalSession(string tenantId, string clientId, string[] scopes, MsalAccessTokenEntity accessTokenEntity, MsalAccountEntity accountEntity,
                    MsalIdTokenEntity idTokenEntity, MsalRefreshTokenEntity refreshTokenEntity)
        {
            TenantId = tenantId ?? throw new ArgumentNullException(nameof(tenantId));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            AccessTokenEntity = accessTokenEntity ?? throw new ArgumentNullException(nameof(accessTokenEntity));
            AccountEntity = accountEntity ?? throw new ArgumentNullException(nameof(accountEntity));
            IdTokenEntity = idTokenEntity ?? throw new ArgumentNullException(nameof(idTokenEntity));
            RefreshTokenEntity = refreshTokenEntity ?? throw new ArgumentNullException(nameof(refreshTokenEntity));
            AccessTokenKey = $"{AccountEntity.HomeAccountId}-{Environment}-{accessTokenEntity.CredentialType.ToLower()}-{ClientId}-{TenantId}-{string.Join(" ", scopes)}";

            AccountKey = $"{AccountEntity.HomeAccountId}-{Environment}-{AccountEntity.Realm}";
            IdTokenKey = $"{AccountEntity.HomeAccountId}-{Environment}-{IdTokenEntity.CredentialType.ToLower()}-{ClientId}-{TenantId}-";
            RefreshTokenKey = $"{AccountEntity.HomeAccountId}-{Environment}-{refreshTokenEntity.CredentialType.ToLower()}-{ClientId}--";

        }

        /// <summary>
        /// Validates if the session is still valid.
        /// </summary>
        /// <returns>True if the session is valid, otherwise false.</returns>
        public bool IsValidSession()
        {
            ArgumentNullException.ThrowIfNull(AccessTokenEntity);
            ArgumentNullException.ThrowIfNull(RefreshTokenEntity);
            ArgumentNullException.ThrowIfNull(AccountEntity);
            ArgumentNullException.ThrowIfNull(IdTokenEntity);

            return AccessTokenEntity != null && !AccessTokenEntity.IsExpired() &&
                   RefreshTokenEntity != null && !RefreshTokenEntity.IsExpired();
        }
    }
}