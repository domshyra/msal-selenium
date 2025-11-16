

namespace Msal_Selenium.Msal.Entities
{
    public class MsalIdTokenEntity
    {
        public string ClientId { get; set; }
        public string CredentialType { get; } = "IdToken";
        public string IdToken { get; set; }
        public string Realm { get; set; }
        public string Environment { get; } = "login.windows.net";


        public MsalIdTokenEntity() { }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalIdTokenEntity"/> class with the specified parameters. 
        /// </summary>
        /// <param name="idToken"></param>
        /// <param name="clientId"></param>
        /// <param name="realm"></param>
        public MsalIdTokenEntity(string idToken, string clientId, string realm)
        {
            IdToken = idToken ?? throw new ArgumentNullException(nameof(idToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
        }
    }
}