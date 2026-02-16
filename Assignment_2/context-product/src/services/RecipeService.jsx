export const fetchRecipes = async () => {
  const res = await fetch("https://dummyjson.com/recipes");
  const data = await res.json();
  return data.recipes;
};

export const updateRecipeAPI = async (id, updatedData) => {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });

  return res.json();
};

export const deleteRecipeAPI = async (id) => {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    method: "DELETE",
  });

  return res.json();
};

export const addRecipeAPI = async (newRecipe) => {
  const res = await fetch("https://dummyjson.com/recipes/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newRecipe),
  });

  return res.json();
};
