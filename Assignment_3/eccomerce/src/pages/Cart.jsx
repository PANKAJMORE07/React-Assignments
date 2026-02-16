import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cartItems, removeFromCart } = useContext(CartContext);


  if (cartItems.length === 0) {
    return <h3>Your cart is empty</h3>;
  }


  return (

    <div>

      <h2>Your Cart</h2>

      {cartItems.map(item => (

        <div
          key={item.id}
          className="card mb-3"
        >

          <div className="card-body">

            <h6>{item.title}</h6>

            <p>
              Price: ${item.price}
            </p>

            <p>
              Quantity: {item.quantity}
            </p>

            <button
              className="btn btn-danger"
              onClick={() =>
                removeFromCart(item.id)
              }
            >
              Remove
            </button>

          </div>

        </div>

      ))}

    </div>

  );
}

export default Cart;
