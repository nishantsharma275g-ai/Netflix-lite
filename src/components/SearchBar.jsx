function SearchBar({ value, onChange }) {
    return (
        <input
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search for movies..."
            aria-label="Search for movies"
        />
    );
}

export default SearchBar;