using Msal_Selenium.Constants;
using Msal_Selenium.TestIntegrators;

namespace Selenium
{
    public class TestFixture : MsalSeleniumFixture
    {
        private static readonly HttpClient HttpClient = new()
        {
            Timeout = TimeSpan.FromSeconds(WaitTimer.PageLoadWaitTime)
        };
        public TestFixture() : base(
            Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") == "Release"
            ? "appsettings.json"
            : "appsettings.development.json",
            HttpClient)
        { }
        public void Dispose()
        {
            HttpClient.Dispose();
        }
    }
}