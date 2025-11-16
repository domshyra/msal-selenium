namespace Msal_Selenium.Msal.Entities
{
    /// <summary>
    /// Represents an MSAL Id Token entity.
    /// </summary>
    public class MsalIdTokenEntity : MsalEnvironment
    {
        /// <summary>
        /// Gets or sets the client Id associated with the token.
        /// </summary>
        public string ClientId { get; set; }

        /// <summary>
        /// Gets the credential type, which is always "IdToken".
        /// </summary>
        public string CredentialType { get; } = "IdToken";

        /// <summary>
        /// Gets or sets the secret (Id token string).
        /// </summary>
        /// <remarks>This needs to be secret and not IdToken.</remarks>
        public string Secret { get; set; }

        /// <summary>
        /// Gets or sets the realm associated with the token.
        /// </summary>
        public string Realm { get; set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="MsalIdTokenEntity"/> class with the specified parameters. 
        /// </summary>
        /// <param name="idToken">The Id token string.</param>
        /// <param name="clientId">The client Id associated with the token.</param>
        /// <param name="realm">The realm associated with the token.</param>
        public MsalIdTokenEntity(string idToken, string clientId, string realm)
        {
            Secret = idToken ?? throw new ArgumentNullException(nameof(idToken));
            ClientId = clientId ?? throw new ArgumentNullException(nameof(clientId));
            Realm = realm ?? throw new ArgumentNullException(nameof(realm));
        }
    }
}