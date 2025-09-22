import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const TransactionList = () => {
  const { transactions } = useContext(GlobalContext);

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mt-4">
      <h3 className="text-lg font-semibold mb-3">History</h3>
      <ul className="divide-y divide-gray-200">
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className={`flex justify-between items-center p-2 ${
              transaction.amount < 0 ? "text-red-500" : "text-green-500"
            }`}
          >
            <div>
              <span className="font-medium">{transaction.text}</span>
              <div className="text-xs text-gray-500">
                {transaction.date || "No date"} {/* 👈 show date */}
              </div>
            </div>
            <span>
              {transaction.amount < 0 ? "-" : "+"}₹{Math.abs(transaction.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;



