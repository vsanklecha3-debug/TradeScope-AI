import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearch() {
    const text = search.toLowerCase();

    if (text.includes("buyer")) {
      navigate("/buyer-finder");
    } else if (text.includes("news")) {
      navigate("/news");
    } else if (text.includes("assistant")) {
      navigate("/assistant");
    } else if (text.includes("intelligence")) {
      navigate("/intelligence");
    } else {
      alert("No matching page found.");
    }
  }

  return (
    <div className="dashboard-search">
      <input
        type="text"
        placeholder="Search features..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;