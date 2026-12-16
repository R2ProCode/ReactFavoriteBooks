import { useState, useEffect } from "react";
import getAxios from './AuthAxios';
import { useAuth } from './AuthContext';
import FavoriteRow from "../components/FavoriteRow";

const Favorites = () => {
    const [favorites, setFavorites] = useState([]);
    const { user } = useAuth();


    const getFavorites = async () => {
        if (!user) {
            return;
        }
        const { data } = await getAxios().get('/api/books/getfavorites');
        setFavorites(data);
    }

    useEffect(() => {
        getFavorites();
    }, []);
    
    return (
        <div className="container mt-5 pt-4">
            <h2 className="mb-4">My Favorite Books</h2>

            {favorites.length === 0 && (
                <h4>No favorite books yet...</h4>
            )}

            <div className="row">   
                {favorites.map(fb => <FavoriteRow
                    key={fb.book.id}
                    favoriteBook={fb}
                    getFavorites={getFavorites} />)}
            </div>
        </div>
    );
}

export default Favorites;