import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search incidents..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: "8px", marginBottom: "15px" }}
    />
  );
}

export default SearchBar;