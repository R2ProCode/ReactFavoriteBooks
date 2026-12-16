using System;
using System.Collections.Generic;
using System.Text;

namespace ReactFavoriteBooks.Data
{
    public class FavoriteBook
    {
        public int UserId { get; set; }
        public int BookId { get; set; }
        public string OpenLibraryId { get; set; }
        public string Notes { get; set; }
        public User User { get; set; }
        public Book Book { get; set; }
    }
}
