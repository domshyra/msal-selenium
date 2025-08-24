using Msal_Selenium.Services;
using OpenQA.Selenium;
using Xunit.Abstractions;

namespace Msal_Selenium.PageObjectModels
{
    public class Page
    {
        protected IWebDriver Driver { get; }
        protected ITestOutputHelper OutputHelper { get; }
        protected IWebDriverLogger Logger { get; }
        public virtual string Url { get; set; } = string.Empty;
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
            Url = webUrl.EndsWith('/') ? webUrl : $"{webUrl}/";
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

            if (!string.IsNullOrWhiteSpace(Url))
            {
                if (!Driver.Url.StartsWith(Url, StringComparison.OrdinalIgnoreCase))
                {
                    throw new InvalidOperationException($"The current URL '{Driver.Url}' does not start with the expected URL '{Url}'.");
                }
            }

            var result = Url == Driver.Url || Driver.Url.StartsWith(Url, StringComparison.OrdinalIgnoreCase);
            if (!result)
            {
                throw new InvalidOperationException($"The current URL '{Driver.Url}' does not match the expected URL '{Url}'.");
            }
        }

        public void NavigateTo(string url)
        {
            Driver.Navigate().GoToUrl(url);
            EnsurePageLoaded();
        }
    }
}