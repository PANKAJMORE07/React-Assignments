import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

function AdminDashboard() {

  const {products, deleteProduct} = useContext(ProductContext);


  return (

    <div>

      <h2>Admin Dashboard</h2>

      <Link
        to="/admin/add"
        className="btn btn-primary mb-3"
      >
        Add Product
      </Link>


      <table className="table">

        <thead>

          <tr>

            <th>ID</th>

            <th>Title</th>

            <th>Price</th>

            <th>Actions</th>

          </tr>

        </thead>


        <tbody>

          {products.map(product => (

            <tr key={product.id}>

              <td>{product.id}</td>

              <td>{product.title}</td>

              <td>${product.price}</td>

              <td>

                <Link
                  to={`/admin/edit/${product.id}`}
                  className="btn btn-warning me-2"
                >
                  Edit
                </Link>


                <button
                  className="btn btn-danger"
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default AdminDashboard;
