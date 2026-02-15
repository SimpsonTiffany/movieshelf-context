import { createContext, useEffect, useState } from "react";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
    const [watchlist, setWatchlist] = useState(() => {
        const saved = localStorage.getItem("watchlist");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }, [watchlist]);

    function toggleWatchlist(movie) {
        setWatchlist((prev) => {
            const exists = prev.some((m) => m.id === movie.id);
            if (exists) return prev.filter((m) => m.id !== movie.id);
            return [...prev, movie];
        });
    }

    function isInWatchlist(id) {
        return watchlist.some((m) => m.id === id);
    }

    return (
        <MovieContext.Provider value={{ watchlist, toggleWatchlist, isInWatchlist }}>
            {children}
        </MovieContext.Provider>
    );
}

