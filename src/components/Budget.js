import React, { useContext, useState, useEffect } from "react";
import { GlobalContext } from "../context/GlobalState";

const Budget = () => {
  const { transactions } = useContext(GlobalContext);
  const [budget, setBudget] = useState(40000); // default budget (you can change)

  const totalExpenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, item) => acc + Math.abs(item.amount), 0);

  const percentUsed = Math.min((totalExpenses / budget) * 100, 100);

  let progressColor = "bg-green-500";
  if (percentUsed > 80) progressColor = "bg-red-500";
  else if (percentUsed > 50) progressColor = "bg-yellow-500";

  return (
    <div className="mb-6 p-4 rounded-xl shadow-lg bg-gradient-to-r from-blue-100 to-blue-200">
      <h3 className="text-lg font-bold mb-2">🎯 Monthly Budget</h3>

      {/* Input for Budget */}
      <div className="flex items-center mb-3">
        <span className="mr-2 font-semibold">Set Budget:</span>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-28 px-2 py-1 border rounded-md text-gray-900"
        />
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-300 rounded-full h-4">
        <div
          className={`h-4 rounded-full ${progressColor}`}
          style={{ width: `${percentUsed}%` }}
        ></div>
      </div>

      {/* Stats */}
      <p className="mt-2 text-sm">
        Spent: <span className="font-bold text-red-600">₹{totalExpenses}</span> /{" "}
        <span className="font-bold">₹{budget}</span>
      </p>
      <p className="text-sm">
        Remaining:{" "}
        <span className="font-bold text-green-600">₹{budget - totalExpenses}</span>
      </p>
    </div>
  );
};

export default Budget;
