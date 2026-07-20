import { NavLink } from "react-router-dom";

function Header({ favoritesCount }) {
    return (
        <header className="navbar">
            <NavLink to="/" className="brand">
                NETFLIX LITE
            </NavLink>

            <nav className="nav-links">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/favorites"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Favorites
                    <span className="favorite-count">
                        {favoritesCount}
                    </span>
                </NavLink>
            </nav>
        </header>
    );
}

export default Header;