namespace Msal_Selenium.Services
{
    /// <summary>
    /// Interface for logging WebDriver information with an xunit ITestOutputHelper.
    /// <example>
    /// <code>
    /// var driver = new ChromeDriver();
    /// var outputHelper = new TestOutputHelper();
    /// var logger = new WebDriverLogger(driver, outputHelper);
    /// 
    /// logger.OutputConsole()
    ///       .OutputScreenshot()
    ///       .OutputCurrentUrl();
    /// </code> 
    /// </example>
    /// </summary>
    public interface IWebDriverLogger
    {
        /// <summary>
        /// Outputs a single line message to the log.
        /// </summary>
        /// <param name="message">The message to log.</param>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputLine(string message);

        /// <summary>
        /// Outputs all logs from the browser console.
        /// </summary>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputConsole();

        /// <summary>
        /// Outputs a base64 screenshot of the page at the current state.
        /// </summary>
        /// <remarks>https://base64.guru/converter/decode/image can decode</remarks>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputScreenshot();

        /// <summary>
        /// Outputs the current URL of the WebDriver.
        /// </summary>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputCurrentUrl();
        /// <summary>
        /// Outputs the current page source of the WebDriver.
        /// </summary>
        /// <param name="token">The token to be used for logging.</param>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputBearingToken(string token);
        /// <summary>
        /// Outputs the current page source of the WebDriver.
        /// </summary>
        /// <returns>The current instance of <see cref="IWebDriverLogger"/>.</returns>
        IWebDriverLogger OutputPageSource();
    }
}
