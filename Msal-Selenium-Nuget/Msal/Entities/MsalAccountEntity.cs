using System.Diagnostics;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Msal_Selenium.Msal.Entities
{
    public class MsalAccountEntity : MsalEnvironment
    {
        public Dictionary<string, object> IdTokenClaims { get; }
        public string ClientId { get; set; }
        public string AuthorityType { get; } = "MSSTS"; // Default authority type for MSAL accounts
        public string ClientInfo { get; }
        public string HomeAccountId { get; }
        public string LocalAccountId { get; }
        public string Realm { get; }
        public string Username { get; }
        public string Name { get; }
        public string CredentialType { get; } = "Account";

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalAccountEntity"/> class.
        /// </summary>
        /// <param name="idToken"></param>
        /// <param name="localAccountId">The local account identifier.</param>
        /// <param name="realm">The realm (tenant Id).</param>
        /// <param name="username">The username associated with the account.</param>
        /// <param name="name"></param>
        /// <param name="clientId"></param>
        public MsalAccountEntity(JwtSecurityToken? idToken, string localAccountId, string realm, string username, string name, string clientId)
        {
            IdTokenClaims = ParseClaims(idToken);
            LocalAccountId = localAccountId ?? throw new ArgumentNullException(nameof(localAccountId));
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
            HomeAccountId = $"{localAccountId}.{realm}";
            Username = username ?? throw new ArgumentNullException(nameof(username));
            Name = name ?? throw new ArgumentNullException(nameof(name));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));

            ClientInfo = EncodeClientInfoToBase64(realm, localAccountId);
        }

        private static string EncodeClientInfoToBase64(string realm, string localAccountId)
        {
            string json = $"{{\"uid\":\"{localAccountId}\",\"utid\":\"{realm}\"}}";
            string? base64 = Convert.ToBase64String(Encoding.UTF8.GetBytes(json));
            string? clientInfo = base64?.Replace("=", "").Replace("+", "-").Replace("/", "_");
            return clientInfo ?? throw new InvalidOperationException("Failed to encode client info to Base64.");
        }
        private static Dictionary<string, object> ParseClaims(JwtSecurityToken? idToken)
        {
            if (idToken == null)
            {
                throw new ArgumentNullException(nameof(idToken), "Id token cannot be null.");
            }

            Dictionary<string, object> claims = new();
            foreach (Claim? claim in idToken.Claims)
            {
                if (claim.Type == "roles")
                {
                    Debug.WriteLine(claim.Type);
                    if (claims.TryGetValue(claim.Type, out object? value))
                    {
                        var existingClaims = (object[])value;
                        var newClaims = new List<object>();
                        newClaims.AddRange(existingClaims);
                        newClaims.Add(claim.Value);
                        claims[claim.Type] = newClaims.ToArray();
                    }
                    else
                    {
                        claims.Add(claim.Type, new object[] { claim.Value });
                    }
                }
                else
                {
                    claims.Add(claim.Type, claim.Value);
                }
            }
            return claims;
        }
    }
}