using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactFavoriteBooks.Data;
using ReactFavoriteBooks.Web.Models;
using System.Security.Claims;

namespace ReactFavoriteBooks.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class BooksController : ControllerBase
    {
        private string _connectionString;

        public BooksController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [AllowAnonymous]
        [HttpGet("search")]
        public List<Book> GetBooks(string query)
        {
            var booksAPI = new BooksAPI();
            return booksAPI.SearchBooks(query);
        }

        [HttpGet("getfavorites")]
        public List<FavoriteBook> GetFavoriteBooks()
        {
            var user = GetCurrentUser();
            if (user == null)
            {
                return new List<FavoriteBook>();
            }

            var repo = new BookRepository(_connectionString);
            return repo.GetFavoriteBooks(user.Id);  
        }

        [HttpPost("addtofavorites")]
        public void AddFavorite(Book book)
        {
            var user = GetCurrentUser();
            var repo = new BookRepository(_connectionString);
            repo.AddFavoriteBook(book, user.Id, book.OpenLibraryId);
        }

        [HttpPost("removefromfavorites")]
        public void RemoveFavorite(RemoveFavoriteViewModel viewModel)
        {
            var user = GetCurrentUser();
            var repo = new BookRepository(_connectionString);
            repo.RemoveFavoriteBook(user.Id, viewModel.OpenLibraryId);
        }

        [HttpPost("setnote")]
        public void SetNote(FavoriteBook favoriteBook)
        {
            var user = GetCurrentUser();
            var repo = new BookRepository(_connectionString);
            repo.UpdateNotes(favoriteBook, user.Id);
        }

        private User GetCurrentUser()
        {
            string email = User.FindFirst(ClaimTypes.Email)?.Value; //get currently logged in users email - this is in place of User.Identity.Name
            if (String.IsNullOrEmpty(email))
            {
                return null;
            }

            var repo = new UserRepository(_connectionString);
            return repo.GetByEmail(email);
        }
    }
}
