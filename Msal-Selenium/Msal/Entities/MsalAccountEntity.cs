using System.Text;

namespace Msal_Selenium.Msal.Entities
{
    public class MsalAccountEntity
    {
        public Dictionary<string, object> IdTokenClaims { get; set; }
        public string AuthorityType { get; } = "MSSTS"; // Default authority type for MSAL accounts
        public string ClientInfo { get; }
        public string Environment { get; } = "login.windows.net";
        public string HomeAccountId { get; set; }
        public string LocalAccountId { get; set; }
        public string Realm { get; set; }
        public string Username { get; set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalAccountEntity"/> class.
        /// </summary>
        /// <param name="claims">The ID token claims.</param>
        /// <param name="homeAccountId">The home account identifier.</param>
        /// <param name="localAccountId">The local account identifier.</param>
        /// <param name="realm">The realm (tenant ID).</param>
        /// <param name="username">The username associated with the account.</param>
        public MsalAccountEntity(Dictionary<string, object> claims, string homeAccountId, string localAccountId, string realm, string username)
        {
            IdTokenClaims = claims ?? throw new ArgumentNullException(nameof(claims));
            LocalAccountId = localAccountId ?? throw new ArgumentNullException(nameof(localAccountId));
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
            HomeAccountId = homeAccountId ?? throw new ArgumentNullException(nameof(homeAccountId));
            Username = username ?? throw new ArgumentNullException(nameof(username));

            ClientInfo = EncodeClientInfoToBase64(realm, localAccountId);
        }

        private static string EncodeClientInfoToBase64(string realm, string localAccountId)
        {
            string json = $"{{\"uid\":\"{localAccountId}\",\"utid\":\"{realm}\"}}";
            string? base64 = Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
            string? clientInfo = base64?.Replace("=", "").Replace("+", "-").Replace("/", "_");
            return clientInfo ?? throw new InvalidOperationException("Failed to encode client info to Base64.");
        }
    }
}