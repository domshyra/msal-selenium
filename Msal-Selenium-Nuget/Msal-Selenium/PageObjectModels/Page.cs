using Msal_Selenium.Services;
using OpenQA.Selenium;
using Xunit.Abstractions;

namespace Msal_Selenium.PageObjectModels
{
    /// <summary>
    /// This represents the base class for all pages in the application.
    /// </summary>
    public class Page
    {
        protected IWebDriver Driver { get; }
        protected ITestOutputHelper OutputHelper { get; }
        protected IWebDriverLogger Logger { get; }
        /// <summary>
        /// The base url for the web page, must end with a trailing slash 'https://msal-selenium.com/'
        /// </summary>
        /// <remarks>This should be a page unauthenticated users can access</remarks>
        public virtual string BaseUrl { get; set; } = string.Empty;
        /// <summary>
        /// The expected title of the page
        /// </summary>
        public virtual string Title { get; set; } = string.Empty;

        public Page(IWebDriver driver, ITestOutputHelper outputHelper, string redirectUrl)
        {
            Driver = driver;
            OutputHelper = outputHelper;
            Logger = new WebDriverLogger(driver, outputHelper);
            SetWebUrl(redirectUrl);
        }
        protected virtual void SetWebUrl(string webUrl)
        {
            if (string.IsNullOrWhiteSpace(webUrl))
            {
                throw new ArgumentException("Web URL cannot be null or empty.", nameof(webUrl));
            }
            BaseUrl = webUrl.EndsWith('/') ? webUrl : $"{webUrl}/";
        }
        public void EnsurePageLoaded()
        {
            if (!string.IsNullOrWhiteSpace(Title))
            {
                if (Driver.Title != Title)
                {
                    throw new InvalidOperationException($"The page title '{Driver.Title}' does not match the expected title '{Title}'.");
                }
            }

            if (!string.IsNullOrWhiteSpace(BaseUrl))
            {
                if (!Driver.Url.StartsWith(BaseUrl, StringComparison.OrdinalIgnoreCase))
                {
                    throw new InvalidOperationException($"The current URL '{Driver.Url}' does not start with the expected URL '{BaseUrl}'.");
                }
            }

            var result = BaseUrl == Driver.Url || Driver.Url.StartsWith(BaseUrl, StringComparison.OrdinalIgnoreCase);
            if (!result)
            {
                throw new InvalidOperationException($"The current URL '{Driver.Url}' does not match the expected URL '{BaseUrl}'.");
            }
        }

        public void NavigateTo(string url)
        {
            Driver.Navigate().GoToUrl(url);
            EnsurePageLoaded();
        }
    }
}