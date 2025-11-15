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
        public void EnterTheKonamiCode_ForEveryUser_ForEveryBrowser(string driverType)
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

                    // Up's
                    page.ClickUpButton();
                    Thread.Sleep(100);
                    page.ClickUpButton();
                    Thread.Sleep(100);
                    _output.WriteLine("up sequences clicked");

                    // Down's 
                    page.ClickDownButton();
                    Thread.Sleep(100);
                    page.ClickDownButton();
                    Thread.Sleep(100);
                    _output.WriteLine("down sequences clicked");

                    // left's
                    page.ClickLeftButton();
                    Thread.Sleep(100);
                    page.ClickLeftButton();
                    Thread.Sleep(100);
                    _output.WriteLine("left sequences clicked");

                    // right's
                    page.ClickRightButton();
                    Thread.Sleep(100);
                    page.ClickRightButton();
                    Thread.Sleep(100);
                    _output.WriteLine("right sequences clicked");

                    _output.WriteLine("all directional buttons are clicked");

                    //Now the a and b buttons should appear so lets wait for them
                    waiter.Until(ExpectedConditions.ElementIsVisible(SandboxPage.CircleButtonsDiv));
                    _output.WriteLine("A and B buttons are visible");

                    waiter.Until(ExpectedConditions.ElementToBeClickable(SandboxPage.CircleButtonA));
                    page.ClickCircleButtonA();
                    _output.WriteLine("a button clicked");
                    Thread.Sleep(100);
                    page.ClickCircleButtonB();
                    _output.WriteLine("b button clicked");

                    _output.WriteLine("all circle buttons are clicked");

                    //Now the a and b buttons are clicked, the start div should appear
                    waiter.Until(ExpectedConditions.ElementIsVisible(SandboxPage.StartButtonDiv));
                    _output.WriteLine("Start button is visible");
                    waiter.Until(ExpectedConditions.ElementToBeClickable(SandboxPage.StartButton));
                    page.ClickStartButton();
                    _output.WriteLine("start button clicked");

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
                // Cleanup code if needed
                webDriver.Quit();
            }

        }
    }
}
