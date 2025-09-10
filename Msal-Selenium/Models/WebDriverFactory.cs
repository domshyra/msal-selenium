using Msal_Selenium.Constants;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Edge;
using OpenQA.Selenium.Firefox;
using OpenQA.Selenium.Safari;

namespace Msal_Selenium.Models
{
    /// <summary>
    /// Creates a specific WebDriver instance based on the provided configuration.
    /// </summary>
    public class WebDriverFactory
    {
        /// <summary>
        /// The WebDriver instance created based on the provided configuration.
        /// </summary>
        public readonly IWebDriver WebDriver;
        /// <summary>
        /// Label for the WebDriver instance (e.g., "Chrome", "Firefox").
        /// </summary>
        public readonly string DriverName;

        /// <summary>
        /// Initializes a new instance of the <see cref="WebDriverFactory"/> class with the specified driver name and arguments.
        /// </summary>
        /// <param name="driverName"></param>
        /// <param name="args"></param>
        public WebDriverFactory(string driverName, string[]? args = null)
        {
            if (string.IsNullOrWhiteSpace(driverName))
            {
                driverName = DriverTypes.FirefoxLocal;
            }
            else if (!new[]
            {
                DriverTypes.ChromeLocal,
                DriverTypes.FirefoxLocal,
                DriverTypes.EdgeLocal,
                DriverTypes.SafariLocal,
                DriverTypes.ChromeHeadless,
                DriverTypes.FirefoxHeadless,
                DriverTypes.EdgeHeadless,
                DriverTypes.SafariHeadless
            }.Contains(driverName.ToLowerInvariant()))
            {
                throw new NotImplementedException($"The specified driver '{driverName}' is not supported.");
            }

            FirefoxProfile profile = new();
            profile.SetPreference("AcceptUntrustedCertificates", true);

            FirefoxOptions fireFoxHeadlessOptions = InitFireFoxHeadless();
            fireFoxHeadlessOptions.Profile = profile;


            //Not all webdrivers take the same args, so we will only add args to the ones we care about
            switch (driverName)
            {
                case "chrome-local":
                    ChromeOptions chromeLocalOptions = InitChromeLocal();
                    AddArgs(chromeLocalOptions, args);
                    WebDriver = new ChromeDriver(chromeLocalOptions);
                    DriverName = DriverTypes.ChromeLocal;
                    break;
                case "firefox-local":
                    FirefoxOptions fireFoxLocalOptions = InitFirefoxLocal();
                    fireFoxLocalOptions.Profile = profile;
                    AddArgs(fireFoxLocalOptions, args);
                    WebDriver = new FirefoxDriver(fireFoxLocalOptions);
                    DriverName = DriverTypes.FirefoxLocal;
                    break;
                case "edge-local":
                    EdgeOptions edgeLocalOptions = InitEdgeLocal();
                    AddArgs(edgeLocalOptions, args);
                    WebDriver = new EdgeDriver(edgeLocalOptions);
                    DriverName = DriverTypes.EdgeLocal;
                    break;
                case "safari-local":
                    SafariOptions safariLocalOptions = InitSafariLocal();
                    AddArgs(safariLocalOptions, args);
                    WebDriver = new SafariDriver(safariLocalOptions);
                    DriverName = DriverTypes.SafariLocal;
                    break;
                case "chrome-headless":
                    ChromeOptions chromeHeadlessOptions = InitChromeHeadless();
                    AddArgs(chromeHeadlessOptions, args);
                    WebDriver = new ChromeDriver(chromeHeadlessOptions);
                    DriverName = DriverTypes.ChromeHeadless;
                    break;
                case "firefox-headless":
                    AddArgs(fireFoxHeadlessOptions, args);
                    WebDriver = new FirefoxDriver(fireFoxHeadlessOptions);
                    DriverName = DriverTypes.FirefoxHeadless;
                    break;
                case "edge-headless":
                    EdgeOptions edgeHeadlessOptions = InitEdgeHeadless();
                    AddArgs(edgeHeadlessOptions, args);
                    WebDriver = new EdgeDriver(edgeHeadlessOptions);
                    DriverName = DriverTypes.EdgeHeadless;
                    break;
                case "safari-headless":
                    //Note: Safari doesn't support headless yet, so we will use the local options for now
                    SafariOptions safariHeadlessOptions = InitSafariLocal();
                    // SafariOptions safariHeadlessOptions = InitSafariHeadless();
                    AddArgs(safariHeadlessOptions, args);
                    WebDriver = new SafariDriver(safariHeadlessOptions);
                    DriverName = DriverTypes.SafariHeadless;
                    break;
                default:
                    AddArgs(fireFoxHeadlessOptions, args);
                    WebDriver = new FirefoxDriver(fireFoxHeadlessOptions);
                    DriverName = "firefox-local";
                    break;
            }

            WebDriver.Manage().Cookies.DeleteAllCookies();
            WebDriver.Navigate().GoToUrl("about:blank");
        }

        /// <summary>
        /// initializes chrome headless
        /// </summary>
        /// <returns></returns>
        private static ChromeOptions InitChromeHeadless()
        {
            ChromeOptions chromeHeadlessOptions = new();
            chromeHeadlessOptions.AddArgument("incognito");
            chromeHeadlessOptions.AddArgument("--headless=new");
            chromeHeadlessOptions.AddArgument("--window-size=1400,600");
            SetLogging(chromeHeadlessOptions);
            return chromeHeadlessOptions;
        }

        /// <summary>
        /// initializes chrome local
        /// </summary>
        /// <returns></returns>
        private static ChromeOptions InitChromeLocal()
        {
            ChromeOptions chromeLocalOptions = new();
            chromeLocalOptions.AddArgument("incognito");
            chromeLocalOptions.AddArgument("--window-size=1400,600");
            SetLogging(chromeLocalOptions);
            return chromeLocalOptions;
        }

        /// <summary>
        /// initializes edge headless
        /// </summary>
        /// <returns></returns>
        private static EdgeOptions InitEdgeHeadless()
        {
            EdgeOptions edgeHeadlessOptions = new();
            edgeHeadlessOptions.AddArgument("incognito");
            edgeHeadlessOptions.AddArgument("--headless=new");
            edgeHeadlessOptions.AddArgument("--window-size=1400,600");
            SetLogging(edgeHeadlessOptions);
            return edgeHeadlessOptions;
        }

        /// <summary>
        /// initializes edge local
        /// </summary>
        /// <returns></returns>
        private static EdgeOptions InitEdgeLocal()
        {
            EdgeOptions edgeLocalOptions = new();
            edgeLocalOptions.AddArgument("incognito");
            edgeLocalOptions.AddArgument("--window-size=1400,600");
            SetLogging(edgeLocalOptions);
            return edgeLocalOptions;
        }

        /// <summary>
        /// initializes firefox headless
        /// </summary>
        /// <returns></returns>
        private static FirefoxOptions InitFireFoxHeadless()
        {
            FirefoxOptions fireFoxHeadlessOptions = new();
            fireFoxHeadlessOptions.AddArgument("--headless");
            fireFoxHeadlessOptions.SetPreference("security.enterprise_roots.enabled", true);
            SetLogging(fireFoxHeadlessOptions);
            return fireFoxHeadlessOptions;
        }

        /// <summary>
        /// initializes firefox local
        /// </summary>
        /// <returns></returns>
        private static FirefoxOptions InitFirefoxLocal()
        {
            FirefoxOptions fireFoxLocalOptions = new();
            fireFoxLocalOptions.SetPreference("security.enterprise_roots.enabled", true);
            SetLogging(fireFoxLocalOptions);
            return fireFoxLocalOptions;
        }

        /// <summary>
        /// initializes safari local
        /// </summary>
        /// <returns></returns>
        private static SafariOptions InitSafariLocal()
        {
            SafariOptions safariLocalOptions = new();
            SetLogging(safariLocalOptions);
            return safariLocalOptions;
        }

        //TODO! this isn't possible yet, but leaving the method here for when it is
        private static SafariOptions InitSafariHeadless()
        {
            SafariOptions safariHeadlessOptions = new();
            SetLogging(safariHeadlessOptions);
            return safariHeadlessOptions;
        }

        /// <summary>
        /// Adds command-line arguments to the specified driver options.
        /// </summary>
        /// <param name="driverOptions"></param>
        /// <param name="args"></param>
        private static void AddArgs(dynamic driverOptions, string[]? args)
        {
            if (args != null)
            {
                foreach (var arg in args)
                {
                    driverOptions.AddArgument(arg);
                }
            }
        }
        /// <summary>
        /// Sets logging preferences for the specified driver options.
        /// </summary>
        /// <param name="driverOptions"></param>
        private static void SetLogging(dynamic driverOptions)
        {
            driverOptions.SetLoggingPreference(LogType.Browser, LogLevel.All);
            driverOptions.SetLoggingPreference(LogType.Client, LogLevel.All);
        }



    }
}