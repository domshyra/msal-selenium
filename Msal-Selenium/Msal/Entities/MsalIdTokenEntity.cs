

namespace Msal_Selenium.Msal.Entities
{
    public class MsalIdTokenEntity : MsalEnvironment
    {
        public string ClientId { get; set; }
        public string CredentialType { get; } = "IdToken";
        /// <summary>
        /// The ID token string.
        /// </summary>
        /// <value></value>
        /// <remarks>This needs to be secret and not IdToken</remarks>
        public string Secret { get; set; }
        public string Realm { get; set; }

        public MsalIdTokenEntity() { }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalIdTokenEntity"/> class with the specified parameters. 
        /// </summary>
        /// <param name="idToken"></param>
        /// <param name="clientId"></param>
        /// <param name="realm"></param>
        public MsalIdTokenEntity(string idToken, string clientId, string realm)
        {
            Secret = idToken ?? throw new ArgumentNullException(nameof(idToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
        }
    }
}