using Msal_Selenium.Models;

namespace Selenium.Tests
{
    public class UserSessionsTest : TestFixture
    {
        public UserSessionsTest() : base()
        {
        }

        [Fact]
        public void ReadOnly()
        {
            var session = Sessions[UserDictionary.UserNameReadOnly];
            Assert.True(session != null, "Session should not be null");
        }

        [Fact]
        public void Admin()
        {
            var session = Sessions[UserDictionary.UserNameAdmin];
            Assert.True(session != null, "Admin session should not be null");
        }
    }
}
