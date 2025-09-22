import React, { useState } from "react";
import Header from "./components/Header";
import Balance from "./components/Balance";
import IncomeExpenses from "./components/IncomeExpenses";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import ExpenseChart from "./components/ExpenseChart";
import TransactionSummary from "./components/TransactionSummary";
import CategoryChart from "./components/CategoryChart";
import Budget from "./components/Budget"; // 👈 NEW Budget Component
import { GlobalProvider } from "./context/GlobalState";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <GlobalProvider>
      <div
        className={`flex items-center justify-center min-h-screen transition-all duration-500 ${
          darkMode
            ? "bg-gray-900 text-gray-100"
            : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-gray-900"
        }`}
      >
        <div
          className={`w-full max-w-6xl rounded-2xl shadow-2xl p-6 transition-all duration-500 ${
            darkMode ? "bg-gray-800 text-gray-100" : "bg-gray-50 text-gray-900"
          }`}
        >
          {/* Header + Dark Mode Toggle */}
          <div className="flex justify-between items-center mb-6">
            <Header />
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 rounded-lg shadow bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Side: Overview & Charts */}
            <div className="space-y-6">
              {/* Balance Card */}
              <div className="p-4 rounded-xl shadow bg-green-100 dark:bg-green-900">
                <h2 className="text-lg font-semibold text-green-900 dark:text-green-200 mb-2">
                  Balance
                </h2>
                <Balance />
              </div>

              {/* Income / Expenses Card */}
              <div className="p-4 rounded-xl shadow bg-blue-100 dark:bg-blue-900">
                <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-2">
                  Income vs Expenses
                </h2>
                <IncomeExpenses />
              </div>

              {/* 🎯 Budget Feature */}
              <div className="p-4 rounded-xl shadow bg-yellow-100 dark:bg-yellow-900">
                <h2 className="text-lg font-semibold text-yellow-900 dark:text-yellow-200 mb-2">
                  Budget Tracker
                </h2>
                <Budget />
              </div>

              {/* Expense Chart */}
              <div className="p-4 rounded-xl shadow bg-purple-100 dark:bg-purple-900">
                <h2 className="text-lg font-semibold text-purple-900 dark:text-purple-200 mb-2">
                  Expense Chart
                </h2>
                <ExpenseChart />
              </div>

              {/* Category Chart */}
              <div className="p-4 rounded-xl shadow bg-pink-100 dark:bg-pink-900">
                <h2 className="text-lg font-semibold text-pink-900 dark:text-pink-200 mb-2">
                  Category Breakdown
                </h2>
                <CategoryChart />
              </div>

              {/* Transaction Summary */}
              <div className="p-4 rounded-xl shadow bg-teal-100 dark:bg-teal-900">
                <h2 className="text-lg font-semibold text-teal-900 dark:text-teal-200 mb-2">
                  Transaction Summary
                </h2>
                <TransactionSummary />
              </div>
            </div>

            {/* Right Side: Transactions */}
            <div className="space-y-6">
              <div className="p-4 rounded-xl shadow bg-white dark:bg-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Transactions
                </h2>
                <TransactionList />
              </div>
              <div className="p-4 rounded-xl shadow bg-white dark:bg-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Add Transaction
                </h2>
                <AddTransaction />
              </div>
            </div>
          </div>
        </div>
      </div>
    </GlobalProvider>
  );
};

export default App;

