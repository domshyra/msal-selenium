namespace Msal_Selenium.Msal.Entities
{
    public class MsalRefreshTokenEntity
    {
        public string RefreshToken { get; set; }
        public string ExpiresOn { get; set; }
        public string ClientId { get; set; }
        public string HomeAccountId { get; set; }
        public string CredentialType { get; } = "RefreshToken";
        public string Environment { get; } = "login.windows.net";

        public MsalRefreshTokenEntity() { }

        public MsalRefreshTokenEntity(string refreshToken, int expiresIn, string clientId, string homeAccountId)
        {
            RefreshToken = refreshToken;
            ClientId = clientId;
            HomeAccountId = homeAccountId;
            ExpiresOn = $"{DateTimeOffset.UtcNow.ToUnixTimeSeconds() + expiresIn}";
        }

        public bool IsExpired()
        {
            long expiresOnUnixTime = long.Parse(ExpiresOn);
            return DateTimeOffset.UtcNow.ToUnixTimeSeconds() > expiresOnUnixTime;
        }
    }
}