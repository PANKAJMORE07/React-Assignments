import { useState } from "react";

function OrderDetails({ orders = [], onRemove, onSetQuantity }) {
  const [editId, setEditId] = useState(null);
  const [tempQty, setTempQty] = useState(1);

  const total = orders.reduce((sum, item) => sum + item.total, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Order Details</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">No items ordered yet.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {orders.map((item) => (
              <li
                key={item.id}
                className="border-b pb-3 flex justify-between items-center"
              >
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ₹ {item.price}
                  </p>
                </div>

                {editId === item.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={tempQty}
                      onChange={(e) =>
                        setTempQty(Number(e.target.value))
                      }
                      className="w-16 border rounded px-2 py-1 text-sm"
                    />

                    <button
                      onClick={() => {
                        onSetQuantity(item.id, tempQty);
                        setEditId(null);
                      }}
                      className="text-green-600 text-sm"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <span>
                      Qty: <strong>{item.quantity}</strong>
                    </span>

                    <button
                      onClick={() => {
                        setEditId(item.id);
                        setTempQty(item.quantity);
                      }}
                      className="text-blue-500 text-sm"
                    >
                      Update
                    </button>
                  </div>
                )}

                <div className="w-20 text-right">
                  ₹ {item.total}
                </div>

                <button
                  onClick={() => onRemove(item.id)}
                  className="text-red-500 text-xs"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 font-bold text-lg">
            Total: ₹ {total}
          </div>
        </>
      )}
    </div>
  );
}

export default OrderDetails;
