import { createContext, useState, useEffect } from "react";
import {
  fetchRecipes,
  updateRecipeAPI,
  deleteRecipeAPI,
  addRecipeAPI,
} from "../services/recipeService";

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectRecipe, setSelectRecipe] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const paginatedRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const data = await fetchRecipes();
        setRecipes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadRecipes();
  }, []);

  const addRecipe = async (newRecipe) => {
    try {
      await addRecipeAPI(newRecipe);

      setRecipes((prev) => {
        const maxId = prev.length > 0 ? Math.max(...prev.map((r) => r.id)) : 0;

        const nextId = maxId + 1;

        return [
          ...prev,
          {
            ...newRecipe,
            id: nextId,
          },
        ];
      });
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteRecipe = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this recipe?",
      );

      if (confirmDelete) {
        await deleteRecipeAPI(id);
        setRecipes((prev) => prev.filter((r) => r.id !== id));
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const updateRecipe = async (id, updatedData) => {
    try {
      await updateRecipeAPI(id, updatedData);

      setRecipes((prev) =>
        prev.map((r) => (r.id === id ? { ...r, ...updatedData } : r)),
      );

      setSelectRecipe(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        filteredRecipes,
        paginatedRecipes,
        totalPages,
        currentPage,
        setCurrentPage,
        loading,
        error,
        searchTerm,
        setSearchTerm,
        selectRecipe,
        setSelectRecipe,
        isAdding,
        setIsAdding,
        deleteRecipe,
        updateRecipe,
        addRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};
