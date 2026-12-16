using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace ReactFavoriteBooks.Data
{
    public class Book
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Author { get; set; }
        public int? PageCount { get; set; }
        public string CoverUrl { get; set; }
        public string OpenLibraryId { get; set; }

        [JsonIgnore]
        public List<FavoriteBook> FavoriteBooks { get; set; }
    }
}
