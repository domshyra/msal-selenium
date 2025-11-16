using Msal_Selenium.Constants;
using Msal_Selenium.Models;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using Selenium.PageObjectModels;
using SeleniumExtras.WaitHelpers;
using Xunit.Abstractions;

namespace Selenium.UiTests
{
    public class SandboxPageShould : TestFixture
    {
        private readonly ITestOutputHelper _output;
        public SandboxPageShould(ITestOutputHelper outputHelper) : base()
        {
            _output = outputHelper;
        }

        [Theory]
        // [InlineData(DriverTypes.ChromeHeadless)]
        // [InlineData(DriverTypes.SafariHeadless)]
        // [InlineData(DriverTypes.FirefoxHeadless)]
        // [InlineData(DriverTypes.EdgeHeadless)]
        [InlineData(DriverTypes.ChromeLocal)]
        // [InlineData(DriverTypes.SafariLocal)]
        public void EnterTheKonamiCode(string driverType)
        {
            WebDriverFactory driver = new(driverType);
            IWebDriver webDriver = driver.WebDriver;
            WebDriverWait waiter = new(webDriver, TimeSpan.FromSeconds(3));

            try
            {
                foreach (var user in this.Sessions.Keys)
                {
                    SandboxPage page = new(webDriver, _output, Sessions[user]);
                    page.NavigateTo();

                    // The login should be done and we should be at the page now. Time to run the tests

                    //Note: i am just waiting(thread.sleep()) in here so the clicks are more visible when debugging, No need for them in real use
                    page.EnterTheKonamiCode(waiter);

                    // Assert that the snackbar notification has appeared
                    waiter.Until(ExpectedConditions.ElementIsVisible(SandboxPage.SnackbarNotification));
                    _output.WriteLine("Snackbar notification is visible");

                }
            }
            catch (Exception ex)
            {
                _output.WriteLine($"Test failed with exception: {ex.Message}");
                throw;
            }
            finally
            {
                webDriver.Quit();
            }

        }
    }
}
