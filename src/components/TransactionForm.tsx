import React, { useState } from 'react';
import { TransactionType } from '../hooks/useTransactions';

interface TransactionFormProps {
  onAddTransaction: (transaction: { description: string; amount: number; type: TransactionType }) => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) return;

    onAddTransaction({
      description,
      amount: parseFloat(amount),
      type,
    });

    setDescription('');
    setAmount('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Nueva Transacción</h2>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-2/5">
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="description">
            Descripción
          </label>
          <input
            id="description"
            type="text"
            className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Ej. Pago de luz"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        
        <div className="w-full md:w-1/5">
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="amount">
            Monto (€)
          </label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0.01"
            className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="w-full md:w-1/5">
          <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="type">
            Tipo
          </label>
          <select
            id="type"
            className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 bg-white"
            value={type}
            onChange={(e) => setType(e.target.value as TransactionType)}
          >
            <option value="expense">Gasto</option>
            <option value="income">Ingreso</option>
          </select>
        </div>

        <div className="w-full md:w-1/5">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-150 ease-in-out"
          >
            Añadir
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;