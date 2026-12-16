using Azure;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ReactFavoriteBooks.Data
{
    public class BookRepository
    {
        private readonly string _connectionString;
        public BookRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        private Book GetBook(string openLibraryId)
        {
            using var ctx = new FavoriteBooksDataContext(_connectionString);
            return ctx.Books.FirstOrDefault(b => b.OpenLibraryId == openLibraryId);
        }

        private int AddBook(Book book)
        {
            using var ctx = new FavoriteBooksDataContext(_connectionString);
            ctx.Books.Add(book);
            ctx.SaveChanges();
            return book.Id;
        }

        public List<FavoriteBook> GetFavoriteBooks(int userId)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            return context.FavoriteBooks
                .Where(fb => fb.UserId == userId)
                .Include(fb => fb.Book)
                .ToList();
        }


        public void AddFavoriteBook(Book book, int userId, string openLibraryId)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            Book b = GetBook(openLibraryId);
            int bookId;
            if (b == null)
            {
                bookId = AddBook(book);
            }
            else
            {
                bookId = b.Id;
            }

            context.FavoriteBooks.Add(new FavoriteBook
            {
                BookId = bookId,
                OpenLibraryId = openLibraryId,
                UserId = userId
            });

            context.SaveChanges();
        }

        public void RemoveFavoriteBook(int userId, string openLibraryId)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            context.Database.ExecuteSqlInterpolated($"DELETE FROM FavoriteBooks WHERE UserId = {userId} AND OpenLibraryId = {openLibraryId}");
            context.SaveChanges();
        }

        public void UpdateNotes(FavoriteBook favoriteBook, int userId)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            var bookId = favoriteBook.BookId;
            var notes = favoriteBook.Notes;
            context.Database.ExecuteSqlInterpolated($"UPDATE FavoriteBooks SET Notes = {notes} WHERE UserId = {userId} AND BookId = {bookId} ");
            context.SaveChanges();
        }
    }
}
