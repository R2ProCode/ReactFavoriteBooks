using ReactFavoriteBooks.Data;

namespace ReactFavoriteBooks.Web
{
    public class BooksAPI
    {
        public List<Book> SearchBooks(string query)
        {
            if (string.IsNullOrWhiteSpace(query) || query.Trim().Length < 3)
            {
                return new List<Book>();
            }

            var client = new HttpClient();
            //List<Book> books = client.GetFromJsonAsync<List<Book>>($"http://books-api.lit-projects.com/books/search?query={query}").Result;
            return client.GetFromJsonAsync<List<Book>>($"http://books-api.lit-projects.com/books/search?query={query}").Result;
        }
    }
}
