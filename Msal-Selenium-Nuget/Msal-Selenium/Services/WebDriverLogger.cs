using OpenQA.Selenium;
using OpenQA.Selenium.Support.Extensions;
using Xunit.Abstractions;

namespace Msal_Selenium.Services
{
    /// <inheritdoc />
    public class WebDriverLogger : IWebDriverLogger
    {
        private readonly IWebDriver _driver;
        private readonly ITestOutputHelper _output;

        /// <inheritdoc />
        public WebDriverLogger(IWebDriver driver, ITestOutputHelper output)
        {
            _driver = driver;
            _output = output;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputLine(string message)
        {
            _output.WriteLine(message);
            return this;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputConsole()
        {
            try
            {
                ILogs logs = _driver.Manage().Logs;
                var logEntries = logs.GetLog(LogType.Browser);

                _output.WriteLine($"Console has {logEntries.Count} lines of output:");

                if (logEntries.Count != 0)
                {
                    foreach (var logEntry in logEntries)
                    {
                        _output.WriteLine($"{logEntry}");
                    }
                }
            }
            catch (WebDriverException ex)
            {
                _output.WriteLine($"Could not retrieve console logs: {ex.Message}");
            }
            return this;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputScreenshot()
        {
            var screenshot = _driver.TakeScreenshot();
            _output.WriteLine($"Screenshot: {screenshot.AsBase64EncodedString}");
            return this;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputCurrentUrl()
        {
            var currentUrl = _driver.Url;
            _output.WriteLine($"Current Url: {currentUrl}");
            return this;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputBearingToken(string token)
        {
            if (!string.IsNullOrWhiteSpace(token))
            {
                _output.WriteLine($"Bearer {token}");
            }
            else
            {
                _output.WriteLine("No token available to log.");
            }
            return this;
        }

        /// <inheritdoc />
        public IWebDriverLogger OutputPageSource()
        {
            var pageSource = _driver.PageSource;
            _output.WriteLine($"Page Source: {pageSource}");
            return this;
        }
    }
}