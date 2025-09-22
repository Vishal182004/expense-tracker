import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const salary = 40000;

  const transactionTotal = transactions.reduce(
    (acc, item) => acc + item.amount,
    0
  );

  const total = salary + transactionTotal;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4">
      <h4 className="text-gray-600">Your Balance</h4>
      <h1 className="text-2xl font-bold">₹{total}</h1>
    </div>
  );
};

export default Balance;
