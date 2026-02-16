import React, { useState } from "react";
import FoodList from "./components/FoodList";
import { foodItems } from "./data/FoodData";
import OrderDetails from "./components/OrderDetails";

function App() {
  const [orders, setOrders] = useState([]);

  const handleOrder = (food, quantity) => {
    setOrders((prev) => [
      ...prev,
      {
        ...food,
        quantity,
        total: food.price * quantity,
      },
    ]);
  };

  const handleOrderRemove = (id) => {
    setOrders((prevOrders) => prevOrders.filter((item) => item.id !== id));
  };

  const handleSetQuantity = (id, newQuantity) => {
    setOrders((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: newQuantity,
                total: newQuantity * item.price,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-1/2 p-6">
        <h1 className="text-3xl font-bold mb-6 text-black bg-white">
          Food Menu
        </h1>
        <FoodList items={foodItems} onOrder={handleOrder} />
      </div>

      <div className="w-1/2 p-6 bg-white border-1">
        <OrderDetails
          orders={orders}
          onRemove={handleOrderRemove}
          onSetQuantity={handleSetQuantity}
        />
      </div>
    </div>
  );
}

export default App;
