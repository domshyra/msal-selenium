using OpenQA.Selenium;
using OpenQA.Selenium.Support.Extensions;
using Xunit.Abstractions;

namespace Msal_Selenium.Services
{
    /// <summary>
    /// Class to help with logging WebDriver information with an xunit ITestOutputHelper
    /// </summary>
    public class WebDriverLogger
    {
        private readonly IWebDriver _driver;
        private readonly ITestOutputHelper _output;

        /// <summary>
        /// Initializes a new instance of the <see cref="WebDriverLogger"/> class.
        /// </summary>
        /// <param name="driver">The WebDriver instance.</param>
        /// <param name="output">The output helper for logging.</param>
        public WebDriverLogger(IWebDriver driver, ITestOutputHelper output)
        {
            _driver = driver;
            _output = output;
        }

        /// <summary>
        /// Outputs all logs from the browser console.
        /// </summary>
        public WebDriverLogger OutputConsole()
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

        /// <summary>
        /// outputs a base64 screenshot of the page at the current state.
        /// </summary>
        /// <remarks>https://base64.guru/converter/decode/image can decode</remarks>
        public WebDriverLogger OutputScreenshot()
        {
            var screenshot = _driver.TakeScreenshot();
            _output.WriteLine($"Screenshot: {screenshot.AsBase64EncodedString}");
            return this;
        }

        /// <summary>
        /// Outputs the current URL of the WebDriver.
        /// </summary>
        /// <returns></returns>
        public WebDriverLogger OutputCurrentUrl()
        {
            var currentUrl = _driver.Url;
            _output.WriteLine($"Current Url: {currentUrl}");
            return this;
        }
    }
}