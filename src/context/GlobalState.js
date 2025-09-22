// src/context/GlobalState.js
import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';

// If you already have an initialState (with your ₹40,000 salary etc.),
// keep yours. This is just an example shape:
const initialState = {
  transactions: [
    // example: { id: 1, text: 'Salary', amount: 40000, category: 'Income', date: '2025-09-01' }
  ],
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Add
  function addTransaction(txn) {
    dispatch({ type: 'ADD_TRANSACTION', payload: txn });
  }

  // NEW: Delete
  function deleteTransaction(id) {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        addTransaction,
        deleteTransaction, // <-- expose it
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
