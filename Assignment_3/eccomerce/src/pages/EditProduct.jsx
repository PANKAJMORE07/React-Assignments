import { useState, useContext, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();

  const navigate = useNavigate();

  const {products, updateProduct} = useContext(ProductContext);


  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");


  
  useEffect(() => {

    const product = products.find(
      p => p.id === Number(id)
    );

    if (product) {

      setTitle(product.title);

      setPrice(product.price);

    }

  }, [id, products]);


  const handleSubmit = () => {

    updateProduct(id, {
      title,
      price
    });

    navigate("/admin");

  };


  return (

    <div>

      <h3>Edit Product</h3>

      <input
        className="form-control mb-2"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="form-control mb-2"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <button
        className="btn btn-success"
        onClick={handleSubmit}
      >
        Update Product
      </button>

    </div>

  );
}

export default EditProduct;
