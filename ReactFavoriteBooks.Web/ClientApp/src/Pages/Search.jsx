import { useEffect, useState } from "react";
import getAxios from './AuthAxios';
import { useAuth } from './AuthContext';

const Search = () => {
    const { user } = useAuth();

    const [searchText, setSearchText] = useState('');
    const [books, setBooks] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const getFavorites = async () => {
        if (!user) {
            return;
        }
        const { data } = await getAxios().get('/api/books/getfavorites');
        setFavorites(data.map(b => b.openLibraryId));
    }

    useEffect(() => {
        getFavorites();
    }, []);

    const onSearchSubmit = async (e) => {
        e.preventDefault();
        if (!searchText.trim()) return;

        setIsLoading(true);
        try {
            const { data } = await getAxios().get(`/api/books/search?query=${encodeURIComponent(searchText) }`);
            setBooks(data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
        console.log(books[0]);

    };

    const onFavoriteToggleClick = async (book) => {
        const isFavorite = favorites.includes(book.openLibraryId);

        if (isFavorite) {
            await getAxios().post('/api/books/removefromfavorites', { openLibraryId: book.openLibraryId });
            await getFavorites();
        } else {
            await getAxios().post('/api/books/addtofavorites', book);
            await getFavorites();
        }
    };


    return (
        <div className="container mt-5">
            <div style={{ marginTop: 80 }}>
                <div className="container mt-5">
                    <h2>Search for Books</h2>
                    <form onSubmit={onSearchSubmit}>
                        <div className="input-group mb-3">
                            <input
                                onChange={e => setSearchText(e.target.value)}
                                type="text"
                                className="form-control"
                                placeholder="Enter book title, author, or ISBN"
                                value={searchText}
                            />
                            <button className="btn btn-primary" type="submit" disabled={isLoading}>
                                {isLoading ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                    </form>
                    {isLoading && (
                        <div className="text-center">
                            <div className="spinner-border text-primary" role="status" style={{ width: '5rem', height: '5rem' }}>
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    )}
                    {!isLoading && books.length > 0 && (
                        <div className="row">
                            {books.map((book) => {
                                const title = book.title;
                                const author = book.author;
                                const pages = book.pageCount || 0   ;
                                const imageSource = book.coverUrl;

                                return (
                                    <div key={book.openLibraryId} className="col-md-4 mb-3">
                                        <div className="card h-100">
                                            <div
                                                className="d-flex align-items-center justify-content-center"
                                                style={{ height: 200 }}
                                            >
                                                <img
                                                    src={imageSource}
                                                    className="card-img-top"
                                                    alt={title}
                                                    style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                                                />
                                            </div>
                                            <div className="card-body d-flex flex-column">
                                                <h5 className="card-title">{title}</h5>
                                                <p className="card-text">{author}</p>
                                                <p className="card-text text-muted mb-3">{pages} pages</p>
                                                <button
                                                    onClick={() => onFavoriteToggleClick(book)}
                                                    className={`btn ${user && favorites.includes(book.openLibraryId) ? 'btn-danger' : 'btn-success'} mt-auto`}
                                                    disabled={!user}
                                                >
                                                    {!user && "Sign in to add to favorites"}
                                                    {user && (favorites.includes(book.openLibraryId) ? "Remove from favorites" : "Add to favorites")}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Search;