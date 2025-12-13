
namespace Msal_Selenium.Constants
{
    /// <summary>
    /// Provides constants for various wait times used in the application.
    /// </summary>
    public static class WaitTimer
    {
        /// <summary>
        /// The default wait time for elements to appear, in seconds.
        /// </summary>
        public const int DefaultWaitTime = 10;

        /// <summary>
        /// The maximum wait time for a page to load, in seconds.
        /// </summary>
        public const int PageLoadWaitTime = 30;

        /// <summary>
        /// The polling interval for checking the presence of an element, in milliseconds.
        /// </summary>
        public const int PollingInterval = 500;

        /// <summary>
        /// A short wait time for quick operations, in seconds.
        /// </summary>
        public const int ShortWaitTime = 5;

        /// <summary>
        /// A long wait time for extended operations, in seconds.
        /// </summary>
        public const int LongWaitTime = 60;

        /// <summary>
        /// An extra long wait time for very extended operations, in seconds.
        /// </summary>
        public const int ExtraLongWaitTime = 120;
    }
}