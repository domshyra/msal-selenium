namespace Msal_Selenium.Services
{
    /// <summary>
    /// Represent an interface for REST API operations to reset failed tests in a selenium run.
    /// </summary>
    public interface IApiRest
    {
        /// <summary>
        /// Gets a string response from a GET request.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <returns></returns>
        Task<string> GetAsync(HttpClient client, string endpoint, string token);
        /// <summary>
        /// Gets a string response from a GET request with query parameters.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <param name="queryParams"></param>
        /// <returns></returns>
        Task<string> GetWithQueryAsync(HttpClient client, string endpoint, string token, Dictionary<string, string> queryParams);
        /// <summary>
        /// Posts a resource to the specified endpoint.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <param name="body"></param>
        /// <returns></returns>
        Task PostAsync(HttpClient client, string endpoint, string token, object body);
        /// <summary>
        /// Updates a resource identified by the specified endpoint.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <param name="body"></param>
        /// <returns></returns>
        Task PutAsync(HttpClient client, string endpoint, string token, object body);
        /// <summary>
        /// Deletes a resource identified by the specified endpoint.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <returns></returns>
        Task DeleteAsync(HttpClient client, string endpoint, string token);
        /// <summary>
        /// Updates a resource identified by the specified endpoint.
        /// </summary>
        /// <param name="client"></param>
        /// <param name="endpoint"></param>
        /// <param name="token"></param>
        /// <param name="body"></param>
        /// <returns></returns>
        Task<string> PatchAsync(HttpClient client, string endpoint, string token, object body);
    }
}