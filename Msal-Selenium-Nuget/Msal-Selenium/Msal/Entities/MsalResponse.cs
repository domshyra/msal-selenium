using Newtonsoft.Json;

namespace Msal_Selenium.Msal.Entities
{

    public class MsalResponse
    {

        [JsonProperty("accessToken")]
        public string[] AccessToken { get; set; }
        [JsonProperty("idToken")]
        public string[] IdToken { get; set; }
        [JsonProperty("refreshToken")]
        public string[] RefreshToken { get; set; }


        public MsalResponse(string[] accessToken, string[] idToken, string[] refreshToken)
        {

            AccessToken = accessToken ?? throw new ArgumentNullException(nameof(accessToken));
            IdToken = idToken ?? throw new ArgumentNullException(nameof(idToken));
            RefreshToken = refreshToken ?? throw new ArgumentNullException(nameof(refreshToken));
        }
    }
}