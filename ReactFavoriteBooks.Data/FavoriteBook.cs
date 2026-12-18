using System;
using System.Collections.Generic;
using System.Text;

namespace ReactFavoriteBooks.Data
{
    public class FavoriteBook
    {
        public int UserId { get; set; }
        public User User { get; set; }

        public int Id { get; set; }
        public string Title { get; set; }
        public string Author { get; set; }
        public string CoverUrl { get; set; }
        public string OpenLibraryId { get; set; }
        public string Note { get; set; }
    }
}
