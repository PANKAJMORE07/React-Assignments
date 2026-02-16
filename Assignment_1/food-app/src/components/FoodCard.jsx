import React, { useState } from "react";

function FoodCard({ food, onOrder }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-xl">
      <div className="h-48 w-full">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover rounded-t-xl"
        />
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">{food.name}</h2>

          <button
            onClick={() => setShowDetails(!showDetails)}
            className="bg-blue-500 text-white px-2 py-1 rounded ml-3"
          >
            {showDetails ? "Hide" : "Show"}
          </button>
        </div>

        {showDetails && (
          <div className="mt-3 text-sm text-gray-600">
            <p>{food.description}</p>
            <p className="mt-2 font-bold text-green-600">₹ {food.price}</p>

            <button
              onClick={() => {
                const qty = parseInt(prompt("Enter quantity:"), 10);

                if (!qty || qty <= 0) {
                  alert("Invalid quantity!");
                  return;
                }

                onOrder(food, qty);
              }}
              className="mt-3 bg-green-500 text-white px-2 py-1 rounded"
            >
              Order Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FoodCard;
