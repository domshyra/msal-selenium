

namespace Msal_Selenium.Msal.Entities
{
    public class MsalIdTokenEntity
    {
        public string ClientId { get; set; }
        public string CredentialType { get; } = "IdToken";
        public string Environment { get; } = "login.microsoftonline.com";
        public string HomeAccountId { get; set; }
        public string IdToken { get; set; }
        public string Realm { get; set; }

        public MsalIdTokenEntity() { }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalIdTokenEntity"/> class with the specified parameters. 
        /// </summary>
        /// <param name="idToken"></param>
        /// <param name="clientId"></param>
        /// <param name="homeAccountId"></param>
        /// <param name="realm"></param>
        public MsalIdTokenEntity(string idToken, string clientId, string homeAccountId, string realm)
        {
            IdToken = idToken;
            ClientId = clientId;
            HomeAccountId = homeAccountId;
            Realm = realm;
        }
    }
}