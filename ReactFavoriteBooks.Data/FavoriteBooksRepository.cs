using Azure;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ReactFavoriteBooks.Data
{
    public class FavoriteBooksRepository
    {
        private readonly string _connectionString;
        public FavoriteBooksRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<FavoriteBook> GetFavoriteBooks(int userId)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            return context.FavoriteBooks.Where(fb => fb.UserId == userId).ToList();
        }

        public void AddFavoriteBook(FavoriteBook book)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            context.FavoriteBooks.Add(book);
            context.SaveChanges();
        }

        public void RemoveFavoriteBook(int userId, int id)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            context.Database.ExecuteSqlInterpolated($"DELETE FROM FavoriteBooks WHERE UserId = {userId} AND Id = {id}");
            context.SaveChanges();
        }

        public void UpdateNotes(string notes, int id)
        {
            using var context = new FavoriteBooksDataContext(_connectionString);
            context.Database.ExecuteSqlInterpolated(
                $"UPDATE FavoriteBooks SET Note = {notes} WHERE Id = {id}");
        }
    }
}
