import { Link } from "react-router-dom";
import { useState } from "react";

function Header({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  }

  return (
    <header className="header">
      <div className="header-content">

        {/* App Title */}
        <Link to="/" className="app-title">
          MovieShelf
        </Link>

        {/* Navigation Links */}
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/watchlist" className="nav-link">Watchlist</Link>
          <Link to="/favorites" className="nav-link">Favorites</Link>
        </nav>

        {/* Search Input */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search movies..."
            className="search-input"
            value={query}
            onChange={handleChange}
          />
        </div>

      </div>
    </header>
  );
}

export default Header;

