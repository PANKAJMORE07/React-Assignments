import { useContext, useState, useEffect } from "react";
import { RecipeContext } from "../context/RecipeContext";

function RecipeForm() {
  const {
    selectRecipe,
    setSelectRecipe,
    isAdding,
    setIsAdding,
    updateRecipe,
    addRecipe,
  } = useContext(RecipeContext);

  const [formData, setFormData] = useState({
    name: "",
    cuisine: "",
    servings: "",
    rating: "",
  });

  useEffect(() => {
    if (selectRecipe) {
      setFormData(selectRecipe);
    }
  }, [selectRecipe]);

  if (!selectRecipe && !isAdding) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (selectRecipe) {
      updateRecipe(selectRecipe.id, formData);
    } else {
      addRecipe(formData);
    }

    setFormData({
      name: "",
      cuisine: "",
      servings: "",
      rating: "",
    });

    setSelectRecipe(null);
    setIsAdding(false);
  };

  return (
    <div className="card p-3 mb-3">
      <h5>{selectRecipe ? "Update Recipe" : "Add Recipe"}</h5>

      {isAdding && !selectRecipe && (
        <input
          type="number"
          className="form-control mb-2"
          name="id"
          placeholder="Enter ID"
          value={formData.id}
          onChange={handleChange}
        />
      )}

      <input
        className="form-control mb-2"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        className="form-control mb-2"
        name="cuisine"
        placeholder="Cuisine"
        value={formData.cuisine}
        onChange={handleChange}
      />

      <input
        type="number"
        className="form-control mb-2"
        name="servings"
        placeholder="Servings"
        value={formData.servings}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.1"
        className="form-control mb-2"
        name="rating"
        placeholder="Rating"
        value={formData.rating}
        onChange={handleChange}
      />

      <button className="btn btn-success" onClick={handleSubmit}>
        {selectRecipe ? "Save Changes" : "Add Recipe"}
      </button>
    </div>
  );
}

export default RecipeForm;
