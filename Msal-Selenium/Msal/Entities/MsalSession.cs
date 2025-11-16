namespace Msal_Selenium.Msal.Entities
{
    /// <summary>
    /// The MSAL session containing all necessary token and account entities for msal authentication.
    /// </summary>
    public class MsalSession
    {
        public MsalAccessTokenEntity AccessTokenEntity { get; set; }
        public MsalAccountEntity AccountEntity { get; set; }
        public MsalIdTokenEntity IdTokenEntity { get; set; }
        public MsalRefreshTokenEntity RefreshTokenEntity { get; set; }
        public string AccessTokenKey { get; set; }
        public string AccountKey { get; set; }
        public string IdTokenKey { get; set; }
        public string RefreshTokenKey { get; set; }
        public string TenantId { get; }
        public string ClientId { get; }
        public string Environment { get; } = "login.windows.net";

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