import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const CategoryChart = () => {
  const { transactions } = useContext(GlobalContext);

  // Group totals by category
  const categories = ["Food", "Shopping", "Travel", "Bills", "Others"];
  const data = categories.map((cat) => ({
    name: cat,
    amount: transactions
      .filter((t) => t.amount < 0 && t.category === cat)
      .reduce((acc, item) => acc + Math.abs(item.amount), 0),
  }));

  return (
    <div className="my-6">
      <h3 className="text-lg font-semibold mb-2">Expenses by Category</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
