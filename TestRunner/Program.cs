using Microsoft.Extensions.Configuration;
using Msal_Selenium.Msal.Entities;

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
        var scopes = configBuilder["MsalConfig:Scopes"]?.Split(',').Select(s => s.Trim()).ToArray() ?? [];
        var msalConfig = new MsalConfig(
            clientId: configBuilder["MsalConfig:ClientId"]!,
            clientSecret: configBuilder["MsalConfig:ClientSecret"]!,
            tenantId: configBuilder["MsalConfig:TenantId"]!,
            scopes: scopes,
            keyVaultClientId: configBuilder["MsalConfig:KeyVaultClientId"],
            keyVaultUrl: configBuilder["MsalConfig:KeyVaultUrl"]
        );

        Console.WriteLine("Hello, World!");

        HttpClient client = new();
        // Initialize MsalAuthenticator with the configuration
        var authenticator = new Msal_Selenium.Msal.Services.MsalAuthenticator(client, msalConfig);
        Console.WriteLine("Testing MsalAuthenticator...");

        string username = configBuilder["MsalConfig:TestUserName"] ?? throw new InvalidOperationException("TestUserName is not configured.");
        string password = configBuilder["MsalConfig:TestUserPassword"] ?? throw new InvalidOperationException("TestUserPassword is not configured.");
        Console.WriteLine($"Test User: {username}");
        Console.WriteLine(authenticator.TestConnection(username!, password!, args.Length > 0 && args[0] == "show-session"));
    }
}
