import React from "react";
import FoodCard from "./FoodCard";


function FoodList({items, onOrder}) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {items.map((food) => (
        <FoodCard key={food.id} food={food} onOrder={onOrder}/>
      ))}
    </div>
  );
}

export default FoodList;
