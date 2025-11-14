using Msal_Selenium.Msal.Entities;
using OpenQA.Selenium;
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
        #endregion

        public void NavigateTo()
        {
            //url already has the end slash
            base.NavigateTo($"{BaseUrl}sandbox");
        }
    }
}