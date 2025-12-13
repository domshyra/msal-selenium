using Msal_Selenium.Msal.Entities;
using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using SeleniumExtras.WaitHelpers;
using Xunit.Abstractions;

namespace Selenium.PageObjectModels
{
    /// <summary>
    /// This is a demo POM used to test the msal-selenium nuget / node packages.
    /// </summary>
    /// <remarks> this is also a good sample if you want to get started using selenium in your own projects
    // </remarks>
    /// <param name="driver"></param>
    /// <param name="output"></param>
    /// <param name="session"></param>
    public class SandboxPage(IWebDriver driver, ITestOutputHelper output, MsalSession session) : DemoAuthenticatedPage(driver, output, session)
    {
        #region directional buttons
        public static By UpButton => By.Id("up-button");
        public void ClickUpButton() => Driver.FindElement(UpButton).Click();
        public static By DownButton => By.Id("down-button");
        public void ClickDownButton() => Driver.FindElement(DownButton).Click();
        public static By LeftButton => By.Id("left-button");
        public void ClickLeftButton() => Driver.FindElement(LeftButton).Click();
        public static By RightButton => By.Id("right-button");
        public void ClickRightButton() => Driver.FindElement(RightButton).Click();

        #endregion

        #region circle buttons
        public static By CircleButtonsDiv => By.Id("circle-buttons-div");
        public static By CircleButtonA => By.Id("circle-button-a");
        public void ClickCircleButtonA() => Driver.FindElement(CircleButtonA).Click();
        public static By CircleButtonB => By.Id("circle-button-b");
        public void ClickCircleButtonB() => Driver.FindElement(CircleButtonB).Click();

        #endregion

        #region start button
        public static By StartButtonDiv => By.Id("start-button-div");
        public static By StartButton => By.Id("start-button");
        public void ClickStartButton() => Driver.FindElement(StartButton).Click();
        #endregion

        #region snackbar notification
        public static By SnackbarNotification => By.Id("snackbar-notification");
        public static By AlertNotificationMessage => By.Id("alert-notification-msg");
        #endregion

        public void NavigateTo()
        {
            //url already has the end slash
            base.NavigateTo($"{BaseUrl}sandbox");
        }
        public void EnterTheKonamiCode(WebDriverWait waiter)
        {
            ClickUpsForKonamiCode();
            ClickDownsForKonamiCode();
            ClickLeftsForKonamiCode();
            ClickRightsForKonamiCode();

            output.WriteLine("all directional buttons are clicked");

            //Now the a and b buttons should appear so lets wait for them
            waiter.Until(ExpectedConditions.ElementIsVisible(SandboxPage.CircleButtonsDiv));
            output.WriteLine("A and B buttons are visible");

            ClickCircleButtonsForKonamiCode(waiter);

            ClickStartButtonForKonamiCode(waiter);
        }

        public void ClickUpsForKonamiCode()
        {
            ClickUpButton();
            Thread.Sleep(100);
            ClickUpButton();
            Thread.Sleep(100);
            output.WriteLine("up sequences clicked");
        }
        public void ClickDownsForKonamiCode()
        {
            ClickDownButton();
            Thread.Sleep(100);
            ClickDownButton();
            Thread.Sleep(100);
            output.WriteLine("down sequences clicked");
        }
        public void ClickLeftsForKonamiCode()
        {
            ClickLeftButton();
            Thread.Sleep(100);
            ClickLeftButton();
            Thread.Sleep(100);
            output.WriteLine("left sequences clicked");
        }
        public void ClickRightsForKonamiCode()
        {
            ClickRightButton();
            Thread.Sleep(100);
            ClickRightButton();
            Thread.Sleep(100);
            output.WriteLine("right sequences clicked");
        }

        public void ClickCircleButtonsForKonamiCode(WebDriverWait waiter)
        {
            waiter.Until(ExpectedConditions.ElementToBeClickable(SandboxPage.CircleButtonA));
            ClickCircleButtonA();
            output.WriteLine("a button clicked");
            Thread.Sleep(100);
            ClickCircleButtonB();
            output.WriteLine("b button clicked");

            output.WriteLine("all circle buttons are clicked");
        }
        public void ClickStartButtonForKonamiCode(WebDriverWait waiter)
        {
            //Now the a and b buttons are clicked, the start div should appear
            waiter.Until(ExpectedConditions.ElementIsVisible(SandboxPage.StartButtonDiv));
            output.WriteLine("Start button is visible");
            waiter.Until(ExpectedConditions.ElementToBeClickable(SandboxPage.StartButton));
            ClickStartButton();
            output.WriteLine("start button clicked");
        }
    }
}