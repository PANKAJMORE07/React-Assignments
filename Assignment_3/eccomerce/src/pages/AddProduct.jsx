import { useState, useContext } from "react";
import { ProductContext } from  "../context/ProductContext"
import { useNavigate } from "react-router-dom";

function AddProduct() {

  const { addProduct } =
    useContext(ProductContext);

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [price, setPrice] = useState("");


  const handleSubmit = () => {

    addProduct({
      title,
      price,
      image: "",
      description: ""
    });

    navigate("/admin");

  };


  return (

    <div>

      <h3>Add Product</h3>

      <input
        className="form-control mb-2"
        placeholder="Title"
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Price"
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <button
        className="btn btn-success"
        onClick={handleSubmit}
      >
        Add
      </button>

    </div>

  );
}

export default AddProduct;
