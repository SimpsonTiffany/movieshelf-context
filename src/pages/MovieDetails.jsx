import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/movieService";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadDetails() {
            try {
                setLoading(true);
                setError("");
                const data = await getMovieDetails(id);
                setMovie(data);
            } catch (err) {
                setError(err?.message || "Failed to load movie details");
            } finally {
                setLoading(false);
            }
        }

        loadDetails();
    }, [id]);

    if (loading) return <LoadingSpinner message="Loading movie details..." />;
    if (error) return <ErrorMessage message={error} />;
    if (!movie) return <p>Movie not found.</p>;

    const posterUrl = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "/placeholder-poster.jpg";

    return (
        <div className="page">
            <h1>{movie.title}</h1>

            <img
                src={posterUrl}
                alt={movie.title}
                className="movie-poster"
                style={{ maxWidth: "320px", borderRadius: "12px" }}
            />

            <p><strong>Rating:</strong> {movie.vote_average}</p>
            <p><strong>Release Date:</strong> {movie.release_date}</p>
            <p><strong>Overview:</strong> {movie.overview}</p>
        </div>
    );
}
