import React, { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const AddTransaction = () => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState("Others"); // 👈 new state

  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: +amount,
      category, // 👈 added category
      date: new Date().toLocaleDateString(),
    };

    addTransaction(newTransaction);
    setText("");
    setAmount(0);
    setCategory("Others");
  };

  return (
    <>
      <h3 className="text-lg font-semibold mt-4">Add new transaction</h3>
      <form onSubmit={onSubmit} className="mt-2">
        <div className="mb-2">
          <label className="block text-sm font-medium">Text</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter description..."
            required
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div className="mb-2">
          <label className="block text-sm font-medium">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
            required
            className="w-full px-3 py-2 border rounded-md"
          />
          <small className="text-gray-500">
            (negative - expense, positive - income)
          </small>
        </div>

        {/* 👇 New Category Dropdown */}
        <div className="mb-2">
          <label className="block text-sm font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white px-3 py-2 rounded-md mt-2 hover:bg-indigo-700 transition"
        >
          Add transaction
        </button>
      </form>
    </>
  );
};

export default AddTransaction;


