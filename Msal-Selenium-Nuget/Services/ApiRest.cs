using System.Net.Http.Headers;

namespace Msal_Selenium.Services
{
    public class ApiRest : IApiRest
    {
        private readonly string _apiUrl;

        public ApiRest(string apiUrl)
        {
            _apiUrl = apiUrl ?? throw new ArgumentNullException(nameof(apiUrl), "API URL cannot be null.");
        }

        /// <inheritdoc />
        public async Task DeleteAsync(HttpClient client, string endpoint, string token)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;

            }
        }

        /// <inheritdoc />
        public async Task<string> GetAsync(HttpClient client, string endpoint, string token)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;

            }
        }

        /// <inheritdoc />
        public async Task<string> GetWithQueryAsync(HttpClient client, string endpoint, string token, Dictionary<string, string> queryParams)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;

            }
        }

        /// <inheritdoc />
        public async Task<string> PatchAsync(HttpClient client, string endpoint, string token, object body)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;

            }
        }

        /// <inheritdoc />
        public async Task PostAsync(HttpClient client, string endpoint, string token, object body)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;

            }
        }

        /// <inheritdoc />
        public async Task PutAsync(HttpClient client, string endpoint, string token, object body)
        {
            try
            {
                AddBearerToken(client, token);
                throw new NotImplementedException();
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine("Exception via Api Rest");
                Console.WriteLine(e.Message);
                throw;
            }
        }

        private void AddBearerToken(HttpClient client, string token)
        {
            ArgumentNullException.ThrowIfNull(client);
            if (string.IsNullOrEmpty(token)) throw new ArgumentNullException(nameof(token), "Token cannot be null or empty.");

            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
        }
    }
}
