using Msal_Selenium.Msal.Entities;
using Msal_Selenium.PageObjectModels;
using OpenQA.Selenium;
using Xunit.Abstractions;

namespace Selenium.PageObjectModels
{
    /// <summary>
    /// This represents the base class for all authenticated pages in the application, the local host is there for the redirect after login
    /// </summary>
    public class DemoAuthenticatedPage : AuthenticatedPage
    {
        public DemoAuthenticatedPage(IWebDriver driver, ITestOutputHelper output, MsalSession session) : base(driver, output, session, "https://localhost:3700/")
        {
            this.Login();
        }

    }


}