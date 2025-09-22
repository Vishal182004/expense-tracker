import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const salary = 40000;

  const extraIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="flex justify-between bg-white shadow-md rounded-lg p-4 mb-4">
      <div className="text-center flex-1">
        <h4 className="text-gray-600">Income</h4>
        <p className="text-green-500 font-bold">₹{salary + extraIncome}</p>
      </div>
      <div className="text-center flex-1 border-l border-gray-200">
        <h4 className="text-gray-600">Expense</h4>
        <p className="text-red-500 font-bold">₹{Math.abs(expenses)}</p>
      </div>
    </div>
  );
};

export default IncomeExpenses;


