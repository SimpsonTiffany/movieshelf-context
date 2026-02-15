import { useContext } from "react";
import { MovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

export default function Watchlist() {
    const { watchlist } = useContext(MovieContext);

    return (
        <div className="page">
            <h1>Watchlist</h1>
            {watchlist.length === 0 ? (
                <p>No movies added yet.</p>
            ) : (
                <div className="grid">
                    {watchlist.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}
