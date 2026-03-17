import React from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useTransactions } from './hooks/useTransactions';

function App() {
  const { 
    transactions, 
    addTransaction, 
    deleteTransaction, 
    balance, 
    totalIncome, 
    totalExpense 
  } = useTransactions();

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-12">
      <header className="bg-blue-600 shadow-lg mb-8">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Contabilidad Empresarial
          </h1>
          <p className="text-blue-100 mt-2">
            Gestión simplificada de ingresos y gastos
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        <Dashboard 
          balance={balance} 
          totalIncome={totalIncome} 
          totalExpense={totalExpense} 
        />
        
        <TransactionForm onAddTransaction={addTransaction} />
        
        <TransactionList 
          transactions={transactions} 
          onDelete={deleteTransaction} 
        />
      </main>
    </div>
  );
}

export default App;