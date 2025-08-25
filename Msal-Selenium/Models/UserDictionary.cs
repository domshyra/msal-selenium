using Microsoft.Extensions.Configuration;

namespace Msal_Selenium.Models
{
    public class UserDictionary
    {
        public static readonly string UserNameAdmin = "usernameadmin";
        public static readonly string PasswordAdmin = "passwordadmin";
        public static readonly string UserNameReadOnly = "usernamereadonly";
        public static readonly string PasswordReadOnly = "passwordreadonly";

        public Dictionary<string, string> Credentials { get; } = new();
        public Dictionary<string, string> Dictionary { get; }

        /// <summary>
        /// Initializes a new instance of the <see cref="UserDictionary"/> class by merging usernames and passwords
        /// from the provided dictionary. The dictionary keys for usernames must start with "UserName" and for passwords
        /// must start with "Password". The method ensures that the number of usernames matches the number of passwords.
        /// </summary>
        /// <param name="userDictionary">
        /// A dictionary containing keys and values for usernames and passwords. 
        /// Keys for usernames should start with "UserName" and keys for passwords should start with "Password".
        /// </param>
        /// <exception cref="ArgumentException">
        /// Thrown when the number of usernames does not match the number of passwords.
        /// </exception>
        public UserDictionary(Dictionary<string, string> userDictionary)
        {
            this.Dictionary = userDictionary ?? throw new ArgumentNullException(nameof(userDictionary));
            var usernames = userDictionary.Where(kvp => kvp.Key.StartsWith("UserName", StringComparison.OrdinalIgnoreCase));
            var passwords = userDictionary.Where(kvp => kvp.Key.StartsWith("Password", StringComparison.OrdinalIgnoreCase));
            if (usernames.Count() != passwords.Count())
            {
                throw new ArgumentException("The number of usernames and passwords must be the same.");
            }

            if (userDictionary != null)
            {
                foreach (var username in usernames)
                {
                    var passwordKey = passwords.First(password => password.Key.EndsWith(username.Key[8..], StringComparison.OrdinalIgnoreCase)).Key;
                    Console.WriteLine($"Username: {username.Value}, Password: {userDictionary[passwordKey]}");
                    Credentials[username.Value] = userDictionary[passwordKey];
                }
            }
        }
        /// <summary>
        /// Reads in user credentials from the specified configuration section and initializes a new instance of the <see cref="UserDictionary"/> class.
        /// </summary>
        /// <param name="configSection"></param>
        /// <returns></returns>
        public static UserDictionary InitializeFromConfig(IConfigurationSection configSection)
        {
            var userDict = new Dictionary<string, string>();
            foreach (var child in configSection.GetChildren())
            {
                var key = child.Key;
                var value = child.Value;
                if (!string.IsNullOrEmpty(key) && !string.IsNullOrEmpty(value))
                {
                    userDict[key] = value;
                }
            }
            return new UserDictionary(userDict);
        }
    }
}