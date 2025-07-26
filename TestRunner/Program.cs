using Microsoft.Extensions.Configuration;
using Msal_Selenium.Msal.Entities;
using Msal_Selenium.Msal.Services;

class Program
{
    /// <summary>
    /// Tests the MSAL authentication process using the provided configuration settings.
    /// </summary>
    /// <exception cref="InvalidOperationException"></exception>
    static void Main()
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

        using HttpClient client = new();
        // Initialize MsalAuthenticator with the configuration
        var authenticator = new MsalAuthenticator(client, msalConfig!);
        Console.WriteLine("Testing MsalAuthenticator...");

        Console.WriteLine($"Test User: {username}");

        bool showCurl = GetDebugSettings(configBuilder, "Curl");
        bool showMsalSession = GetDebugSettings(configBuilder, "MsalSession");
        //TODO! some how andother scope is being added after MSALConfig is initialized
        var connectionResult = authenticator.TestConnection(username!, password!, showMsalSession, showCurl);
        Console.WriteLine(connectionResult);
    }

    private static bool GetDebugSettings(IConfiguration config, string key)
    {
        bool showCurl = false;
        var showCurlConfig = config[$"Debugging:Show{key}"];
        if (!string.IsNullOrEmpty(showCurlConfig))
        {
            bool.TryParse(showCurlConfig, out showCurl);
        }
        return showCurl;
    }
}
