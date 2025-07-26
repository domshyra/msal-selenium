using Microsoft.Extensions.Configuration;
using Msal_Selenium.Msal.Entities;
using Msal_Selenium.Msal.Services;

// See https://aka.ms/new-console-template for more information
class Program
{
    static void Main(string[] args)
    {
        // Build configuration
        Console.WriteLine(AppContext.BaseDirectory);
        //TODO! add key vault support for storing sensitive data
        var configBuilder = new ConfigurationBuilder()
                 .SetBasePath(AppContext.BaseDirectory)
                 .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
                 .Build();

        // Bind configuration to MsalConfig
        var section = configBuilder.GetSection("MsalConfig").AsEnumerable();
        if (section == null || !section.Any())
        {
            throw new InvalidOperationException("MsalConfig section is missing or empty in the configuration.");
        }
        foreach (var kvp in section)
        {
            Console.WriteLine($"{kvp.Key}: {kvp.Value}");
        }
        var msalConfig = configBuilder.GetSection("MsalConfig").Get<MsalConfig>();

        string username = configBuilder["MsalConfig:TestUserName"] ?? throw new InvalidOperationException("TestUserName is not configured.");
        string password = configBuilder["MsalConfig:TestUserPassword"] ?? throw new InvalidOperationException("TestUserPassword is not configured.");

        HttpClient client = new();
        // Initialize MsalAuthenticator with the configuration
        var authenticator = new MsalAuthenticator(client, msalConfig);
        Console.WriteLine("Testing MsalAuthenticator...");

        Console.WriteLine($"Test User: {username}");
        bool showCurl = false;
        var showCurlConfig = configBuilder["ShowCurlWhenDebugging"];
        if (!string.IsNullOrEmpty(showCurlConfig))
        {
            bool.TryParse(showCurlConfig, out showCurl);
        }
        var connectionResult = authenticator.TestConnection(username!, password!, args.Length > 0 && args[0] == "show-session", showCurl);
        Console.WriteLine(connectionResult);
    }
}
