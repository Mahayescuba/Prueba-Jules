import React from 'react';

interface DashboardProps {
  balance: number;
  totalIncome: number;
  totalExpense: number;
}

const Dashboard: React.FC<DashboardProps> = ({ balance, totalIncome, totalExpense }) => {
  const formatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
        <h2 className="text-gray-500 text-sm uppercase font-semibold tracking-wider">Balance General</h2>
        <p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-gray-800' : 'text-red-600'}`}>
          {formatter.format(balance)}
        </p>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
        <h2 className="text-gray-500 text-sm uppercase font-semibold tracking-wider">Total Ingresos</h2>
        <p className="text-3xl font-bold mt-2 text-green-600">
          {formatter.format(totalIncome)}
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
        <h2 className="text-gray-500 text-sm uppercase font-semibold tracking-wider">Total Gastos</h2>
        <p className="text-3xl font-bold mt-2 text-red-600">
          {formatter.format(totalExpense)}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;