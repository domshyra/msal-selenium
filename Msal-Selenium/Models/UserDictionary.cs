namespace Msal_Selenium.Models
{
    public class UserDictionary
    {
        public static readonly string UserNameAdmin = "usernameadmin";
        public static readonly string PasswordAdmin = "passwordadmin";
        public static readonly string UserNameReadOnly = "usernamereadonly";
        public static readonly string PasswordReadOnly = "passwordreadonly";

        public Dictionary<string, string> Credentials { get; } = new Dictionary<string, string>
        {
            { UserNameAdmin, PasswordAdmin },
            { UserNameReadOnly, PasswordReadOnly }
        };

        public UserDictionary(Dictionary<string, string> userDictionary)
        {

            if (userDictionary != null)
            {
                foreach (var kvp in userDictionary)
                {
                    Credentials[kvp.Key] = kvp.Value;
                }
            }
        }

        public List<string> GetUserNamesKeys()
        {
            return GetKeysWithPrefix("UserName");
        }
        public List<string> GetPasswordsKeys()
        {
            return GetKeysWithPrefix("Password");
        }

        private static List<string> GetKeysWithPrefix(string prefix)
        {
            return typeof(UserDictionary)
                .GetFields(System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.Static)
                .Where(field => field.Name.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                .Select(field => field.GetValue(null)?.ToString())
                .Where(value => !string.IsNullOrEmpty(value))
                .ToList();
        }


    }
}