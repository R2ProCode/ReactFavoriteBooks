import { useState } from "react";
import getAxios from "../Pages/AuthAxios";

const FavoriteRow = ({ favoriteBook, getFavorites }) => {
    const [note, setNote] = useState('');
    const [noteMode, setNoteMode] = useState(false);
    const [showNote, setShowNote] = useState(false);

    const onDeleteClick = async (favoriteBook) => {
        await getAxios().post('/api/books/removefromfavorites', { id: favoriteBook.id });
        await getFavorites();
    }

    const updateNote = async () => {
        await getAxios().post('/api/books/setnote', { id: favoriteBook.id, notes: note });
        await getFavorites();
        setNoteMode(false);
    };

    return (

        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0">
                <div className="position-relative">
                    <img
                        src={favoriteBook.coverUrl}
                        className="card-img-top"
                        alt={favoriteBook.title}
                        style={{ height: 200, objectFit: "contain" }}
                    />
                    <button
                        onClick={() => onDeleteClick(favoriteBook)}
                        className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                        title="Remove from favorites"
                    >
                        <i className="bi bi-trash" />
                    </button>
                </div>
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-truncate">{favoriteBook.title}</h5>
                    <p className="card-text text-muted">by {favoriteBook.author}</p>
                    <div className="mt-auto">
                        <button
                            onClick={() => {setNoteMode(true), setShowNote(false)}}
                            className="btn btn-outline-primary w-100 mb-2">
                            {favoriteBook.note ? "Edit Note" : "Add Note"}
                        </button>
                        {favoriteBook.note && <button onClick={() => setShowNote(!showNote)} className="btn btn-outline-dark w-100">
                            {showNote ? "Hide Note" : "Show Note"}
                        </button>}
                        {noteMode && !showNote && <div className="mt-3">
                            <textarea onChange={(e) => setNote(e.target.value)} className="form-control" rows="3" placeholder="Add your notes here...">
                                {favoriteBook.note}</textarea>
                            <div className="d-flex justify-content-between mt-2">
                                <button onClick={() => updateNote()} className="btn btn-success">Save Note</button>
                                <button onClick={() => setNoteMode(false)} className="btn btn-outline-secondary ms-2">Cancel</button>
                            </div>
                        </div>}
                        {showNote && <div className="mt-3"><h6>Note</h6><p>{favoriteBook.note}</p></div>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FavoriteRow;