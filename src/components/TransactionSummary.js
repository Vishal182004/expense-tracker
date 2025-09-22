import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const TransactionSummary = () => {
  const { transactions } = useContext(GlobalContext);

  if (transactions.length === 0) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg mt-4 text-center">
        <h3 className="text-lg font-semibold">Transaction Summary</h3>
        <p className="text-sm text-gray-500">No transactions yet</p>
      </div>
    );
  }

  const amounts = transactions.map((t) => t.amount);

  const totalTransactions = transactions.length;
  const highestExpense = Math.min(...amounts);
  const highestIncome = Math.max(...amounts);
  const average = (
    amounts.reduce((acc, item) => acc + item, 0) / totalTransactions
  ).toFixed(2);

  return (
    <div className="bg-gray-100 p-4 rounded-lg mt-4 shadow">
      <h3 className="text-lg font-semibold mb-2">Transaction Summary</h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <p>
          <span className="font-medium">Total:</span> {totalTransactions}
        </p>
        <p>
          <span className="font-medium">Highest Income:</span> ₹
          {highestIncome > 0 ? highestIncome : 0}
        </p>
        <p>
          <span className="font-medium">Highest Expense:</span> ₹
          {highestExpense < 0 ? highestExpense : 0}
        </p>
        <p>
          <span className="font-medium">Average:</span> ₹{average}
        </p>
      </div>
    </div>
  );
};

export default TransactionSummary;
