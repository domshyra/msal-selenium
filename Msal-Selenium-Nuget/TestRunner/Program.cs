using Microsoft.Extensions.Configuration;
using Msal_Selenium.Models;
using Msal_Selenium.Msal.Services;
using Newtonsoft.Json;

class Program
{
    /// <summary>
    /// Tests the MSAL authentication process using the provided configuration settings.
    /// </summary>
    /// <exception cref="InvalidOperationException"></exception>
    static void Main()
    {
        // Build configuration
        //TODO! add key vault support for storing sensitive data
        var configBuilder = new ConfigurationBuilder()
                 .SetBasePath(AppContext.BaseDirectory)
                 .AddJsonFile(
                    Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") == "Release"
                    ? "appsettings.json"
                    : "appsettings.development.json",
                     optional: false, reloadOnChange: true)
                 .Build();

        // Bind configuration to MsalConfig
        var section = configBuilder.GetSection("MsalConfig").AsEnumerable();
        if (section == null || !section.Any())
        {
            throw new InvalidOperationException("MsalConfig section is missing or empty in the configuration.");
        }
        var msalConfig = new MsalSeleniumConfig(configBuilder);
        string username = configBuilder["MsalConfig:TestUserName"] ?? throw new InvalidOperationException("TestUserName is not configured.");
        string password = configBuilder["MsalConfig:TestUserPassword"] ?? throw new InvalidOperationException("TestUserPassword is not configured.");

        using HttpClient client = new();
        // Initialize MsalAuthenticator with the configuration
        var authenticator = new MsalAuthenticator(client, msalConfig!);
        Console.WriteLine("Testing MsalAuthenticator...");

        Console.WriteLine($"Test User: {username}");
        LogDebugSettings(configBuilder);

        bool showCurl = GetDebugSettings(configBuilder, "Curl");
        bool showMsalSession = GetDebugSettings(configBuilder, "MsalSession");
        var (token, curlRequest) = authenticator.TestConnection(username!, password!, showMsalSession, showCurl);
        Console.WriteLine(showMsalSession ? JsonConvert.SerializeObject(token) : "Token received. Not displaying due to settings.");
        Console.WriteLine(showCurl ? curlRequest : "Curl request not displayed due to settings.");
    }

    private static bool GetDebugSettings(IConfiguration config, string key)
    {
        bool showCurl = false;
        var showCurlConfig = config[$"Debugging:Show{key}"];
        if (!string.IsNullOrEmpty(showCurlConfig))
        {
            _ = bool.TryParse(showCurlConfig, out showCurl);
        }
        return showCurl;
    }

    private static void LogDebugSettings(IConfiguration config)
    {
        bool showCurl = GetDebugSettings(config, "Curl");
        bool showMsalSession = GetDebugSettings(config, "MsalSession");
        Console.WriteLine($"Show Curl: {showCurl}");
        Console.WriteLine($"Show MSAL Session: {showMsalSession}");
    }
}
