// components/ExpenseTable.tsx
import React, { useState } from 'react';
import { z } from 'zod';

const ExpenseTableSchema = z.object({
  expenses: z.array(z.object({
    id: z.string(),
    category: z.string(),
    amount: z.number(),
    description: z.string(),
    date: z.string(),
    status: z.enum(['verified', 'pending', 'flagged']),
  })).optional(),
});

type ExpenseTableProps = z.infer<typeof ExpenseTableSchema>;

const mockExpenses = [
  { id: '1', category: 'Food & Dining', amount: 45.50, description: 'Dinner at restaurant', date: '2024-01-15', status: 'verified' as const },
  { id: '2', category: 'Transportation', amount: 32.75, description: 'Uber ride', date: '2024-01-14', status: 'pending' as const },
  { id: '3', category: 'Shopping', amount: 129.99, description: 'New headphones', date: '2024-01-13', status: 'verified' as const },
  { id: '4', category: 'Utilities', amount: 89.99, description: 'Electricity bill', date: '2024-01-12', status: 'verified' as const },
  { id: '5', category: 'Entertainment', amount: 24.99, description: 'Movie tickets', date: '2024-01-11', status: 'verified' as const },
  { id: '6', category: 'Healthcare', amount: 65.00, description: 'Pharmacy', date: '2024-01-10', status: 'flagged' as const },
  { id: '7', category: 'Food & Dining', amount: 18.75, description: 'Coffee shop', date: '2024-01-09', status: 'verified' as const },
  { id: '8', category: 'Transportation', amount: 45.00, description: 'Gas station', date: '2024-01-08', status: 'verified' as const },
];

function ExpenseTable({ 
  expenses = mockExpenses 
}: ExpenseTableProps) {
  const [sortField, setSortField] = useState<keyof typeof mockExpenses[0]>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field: keyof typeof mockExpenses[0]) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const filteredAndSortedExpenses = expenses
    .filter(expense => 
      expense.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      return 0;
    });

  const totalAmount = filteredAndSortedExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const getStatusBadge = (status: 'verified' | 'pending' | 'flagged') => {
    const styles = {
      verified: 'bg-green-50 text-green-700 border-green-200',
      pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      flagged: 'bg-red-50 text-red-700 border-red-200'
    };
    
    const labels = {
      verified: 'Verified',
      pending: 'Pending',
      flagged: 'Flagged'
    };

    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Expense Details</h3>
            <p className="text-sm text-gray-500">Complete transaction history</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Total Displayed</p>
          <p className="text-xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search expenses by category or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
          <svg className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {[
                { key: 'date', label: 'Date' },
                { key: 'category', label: 'Category' },
                { key: 'description', label: 'Description' },
                { key: 'amount', label: 'Amount' },
                { key: 'status', label: 'Status' }
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort(key as keyof typeof mockExpenses[0])}
                >
                  <div className="flex items-center gap-1">
                    {label}
                    <svg className={`w-4 h-4 transition-transform ${sortField === key ? 'text-gray-700' : 'text-gray-300'} ${sortDirection === 'desc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAndSortedExpenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Date(expense.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm font-medium text-gray-900">{expense.category}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {expense.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                  ${expense.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(expense.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
        <div>
          Showing {filteredAndSortedExpenses.length} of {expenses.length} expenses
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExpenseTable;