import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";

function Home() {
  const { products, loading, error } = useContext(ProductContext);

  const {addToCart} = useContext(CartContext);

  if (loading) {
    return <h3>Loading products...</h3>;
  }

  if (error) {
    return <h3>{error}</h3>;
  }

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-md-3 mb-4" key={product.id}>
          <div className="card h-100">
            <img
              src={product.image}
              className="card-img-top"
              style={{ height: "200px", objectFit: "contain" }}
            />

            <div className="card-body">
              <h6>{product.title}</h6>

              <p>${product.price}</p>

              <button
                className="btn btn-primary"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
