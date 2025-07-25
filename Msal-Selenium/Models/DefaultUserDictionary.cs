namespace Msal_Selenium.Models
{
    public class DefaultUserDictionary
    {
        public static readonly string UserNameAdmin = "usernameadmin";
        public static readonly string PasswordAdmin = "passwordadmin";
        public static readonly string UserNameReadOnly = "usernamereadonly";
        public static readonly string PasswordReadOnly = "passwordreadonly";

        /// <summary>
        /// Returns a dictionary containing the default user credentials.
        /// <example>
        /// <code>
        /// var defaultCredentials = DefaultUserDictionary.GetUserCredentials();
        /// foreach (var kvp in defaultCredentials)
        /// {
        ///     Console.WriteLine($"Username: {kvp.Key}, Password: {kvp.Value}");
        /// }
        /// This will output:
        /// Username: usernameadmin, Password: passwordadmin
        /// Username: usernamereadonly, Password: passwordreadonly
        /// </code>
        /// </example>
        /// </summary>
        public static Dictionary<string, string> GetUserCredentials()
        {
            return new Dictionary<string, string>
            {
                { UserNameAdmin, PasswordAdmin },
                { UserNameReadOnly, PasswordReadOnly }
            };
        }

        /// <summary>
        /// Returns a dictionary containing the default user credentials, plus any additional credentials provided.
        /// <param name="userDictionary">A dictionary of additional user credentials to include.</param>
        /// <example>
        /// <code>
        /// var customUsers = new Dictionary&lt;string, string&gt;
        /// {
        ///     { "usernamesuperadmin", "passwordsuperadmin" },
        ///     { "usernameninja", "passwordninja" }
        /// };
        /// var allCredentials = DefaultUserDictionary.GetUserCredentials(customUsers);
        /// foreach (var kvp in allCredentials)
        /// {
        ///     Console.WriteLine($"Username: {kvp.Key}, Password: {kvp.Value}");
        /// }
        /// This will output:
        /// Username: usernameadmin, Password: passwordadmin
        /// Username: usernamereadonly, Password: passwordreadonly
        /// Username: usernamesuperadmin, Password: passwordsuperadmin
        /// Username: usernameninja, Password: passwordninja
        /// </code>
        /// </example>
        /// </summary>
        public static Dictionary<string, string> GetUserCredentials(Dictionary<string, string> userDictionary)
        {
            return new Dictionary<string, string>
            {
                { UserNameAdmin, PasswordAdmin },
                { UserNameReadOnly, PasswordReadOnly }
            }.Concat(userDictionary).ToDictionary(kvp => kvp.Key, kvp => kvp.Value);
        }
    }
}