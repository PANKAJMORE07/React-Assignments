import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

function Header() {
  const { setIsAdding, setSelectRecipe } = useContext(RecipeContext);

  const handleAddClick = () => {
    setSelectRecipe(null);
    setIsAdding(true);
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h3>Recipes</h3>

      <button className="btn btn-primary" onClick={handleAddClick}>
        Add Recipe
      </button>
    </div>
  );
}

export default Header;
