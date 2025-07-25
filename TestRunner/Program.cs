using Microsoft.Extensions.Configuration;
using Msal_Selenium.Msal.Entities;

// See https://aka.ms/new-console-template for more information
class Program
{
    static void Main(string[] args)
    {
        // Build configuration
        //TODO! add key vault support for storing sensitive data
        var configBuilder = new ConfigurationBuilder()
                 .SetBasePath(AppContext.BaseDirectory)
                 .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
                 .Build();

        // Bind configuration to MsalConfig
        var msalConfig = configBuilder.GetSection("MsalConfig").Get<MsalConfig>();

        Console.WriteLine("Hello, World!");

        HttpClient client = new HttpClient();
        // Initialize MsalAuthenticator with the configuration
        var authenticator = new Msal_Selenium.Msal.Services.MsalAuthenticator(client, msalConfig);
        Console.WriteLine("Testing MsalAuthenticator...");

        string username = configBuilder["MsalConfig:TestUserName"];
        string password = configBuilder["MsalConfig:TestUserPassword"];
        Console.WriteLine($"Test User: {username}");
        Console.WriteLine(authenticator.TestConnection(username, password, args.Length > 0 && args[0] == "show-session"));
    }
}
