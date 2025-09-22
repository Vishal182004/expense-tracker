import React, { useContext } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { GlobalContext } from "../context/GlobalState";

const COLORS = [
  "#FF6384",
  "#36A2EB",
  "#FFCE56",
  "#4BC0C0",
  "#9966FF",
  "#FF9F40",
  "#00C49F",
  "#FF4444",
];

const ExpenseChart = () => {
  const { transactions } = useContext(GlobalContext);

  // Filter only expenses (negative amounts)
  const expenses = transactions.filter((t) => t.amount < 0);

  // Group expenses by category (transaction text)
  const expenseData = expenses.reduce((acc, curr) => {
    const name = curr.text;
    const amount = Math.abs(curr.amount);

    if (acc[name]) {
      acc[name] += amount;
    } else {
      acc[name] = amount;
    }

    return acc;
  }, {});

  // Convert grouped data into recharts format
  const data = Object.keys(expenseData).map((key) => ({
    name: key,
    value: expenseData[key],
  }));

  if (data.length === 0) {
    return (
      <div className="bg-white shadow-md rounded-lg p-4 mt-4 text-center text-gray-500">
        No expenses yet to display chart.
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mt-4">
      <h3 className="text-lg font-semibold mb-3 text-center">Expense Breakdown</h3>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={({ name, percent }) =>
            `${name}: ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default ExpenseChart;

