using Newtonsoft.Json;

namespace Msal_Selenium.Msal.Entities
{
    public class MsalToken
    {
        [JsonProperty("access_token")]
        public string? AccessToken { get; set; }
        [JsonProperty("expires_in")]
        public int ExpiresIn { get; set; }
        [JsonProperty("ext_expires_in")]
        public int ExtExpiresIn { get; set; }
        [JsonProperty("id_token")]
        public string? IdToken { get; set; }
        [JsonProperty("refresh_token")]
        public string RefreshToken { get; set; }
        [JsonProperty("scope")]
        public string? Scope { get; set; }
        [JsonProperty("token_type")]
        public string? TokenType { get; set; }
    }
}