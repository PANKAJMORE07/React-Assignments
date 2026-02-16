import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

function RecipeTable() {
  const {
    recipes,
    filteredRecipes,
    loading,
    error,
    deleteRecipe,
    setSelectRecipe,
  } = useContext(RecipeContext);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Cuisine</th>
          <th>Servings</th>
          <th>Rating</th>
          <th>Options</th>
        </tr>
      </thead>

      <tbody>
        {filteredRecipes.map((recipe) => (
          <tr key={recipe.id}>
            <td>{recipe.id}</td>
            <td>{recipe.name}</td>
            <td>{recipe.cuisine}</td>
            <td>{recipe.servings}</td>
            <td>{recipe.rating}</td>
            <td>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => setSelectRecipe(recipe)}
              >
                Update
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteRecipe(recipe.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RecipeTable;
