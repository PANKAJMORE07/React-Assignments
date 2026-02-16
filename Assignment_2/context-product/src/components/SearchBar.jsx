import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

function SearchBar() {
  const { searchTerm, setSearchTerm } = useContext(RecipeContext);

  return (
    <div className="mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
