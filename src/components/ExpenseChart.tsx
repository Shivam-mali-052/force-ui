// components/ExpenseChart.tsx
import React from 'react';
import { z } from 'zod';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

const ExpenseChartSchema = z.object({
  data: z.array(z.object({
    category: z.string(),
    amount: z.number(),
    count: z.number(),
    trend: z.number(),
  })).optional(),
  chartType: z.enum(['bar', 'pie', 'line']).optional(),
  timeRange: z.enum(['week', 'month', 'year']).optional(),
});

type ExpenseChartProps = z.infer<typeof ExpenseChartSchema>;

const mockData = [
  { category: 'Food & Dining', amount: 450, count: 12, trend: 420 },
  { category: 'Transportation', amount: 320, count: 8, trend: 300 },
  { category: 'Shopping', amount: 580, count: 5, trend: 550 },
  { category: 'Entertainment', amount: 210, count: 7, trend: 180 },
  { category: 'Utilities', amount: 180, count: 3, trend: 175 },
  { category: 'Healthcare', amount: 120, count: 2, trend: 100 },
];

function ExpenseChart({ 
  data = mockData, 
  chartType = 'bar',
  timeRange = 'month'
}: ExpenseChartProps) {
  const getChartColors = () => {
    const colors = [
      '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
      '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'
    ];
    return colors.slice(0, data.length);
  };

  const formatCurrency = (value: number) => {
    return `$${value.toFixed(2)}`;
  };

  const renderChart = () => {
    const colors = getChartColors();
    
    switch (chartType) {
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => {
                  const percentage = percent !== undefined ? (percent * 100).toFixed(0) : '0';
                  return `${name}: ${percentage}%`;
                }}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
                nameKey="category"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => {
                  const numValue = typeof value === 'number' ? value : Number(value);
                  return [formatCurrency(numValue), 'Amount'];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                formatter={(value) => {
                  const numValue = typeof value === 'number' ? value : Number(value);
                  return [formatCurrency(numValue), 'Amount'];
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="trend" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        );

      default: // bar
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                formatter={(value, name) => {
                  const numValue = typeof value === 'number' ? value : Number(value);
                  const displayName = name === 'amount' ? 'Amount' : 'Count';
                  return [name === 'count' ? numValue.toString() : formatCurrency(numValue), displayName];
                }}
              />
              <Legend />
              <Bar dataKey="amount" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Amount" />
              <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} name="Count" />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  const getTimeRangeLabel = () => {
    switch (timeRange) {
      case 'week': return 'Weekly';
      case 'month': return 'Monthly';
      case 'year': return 'Yearly';
      default: return 'Monthly';
    }
  };

  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Spending Analysis</h3>
            <p className="text-sm text-gray-500">{getTimeRangeLabel()} breakdown by category</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-50 text-blue-600">
            Bar
          </button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200">
            Pie
          </button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200">
            Line
          </button>
        </div>
      </div>

      <div className="mb-8">
        {renderChart()}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Total Spent</p>
          <p className="text-2xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Categories</p>
          <p className="text-2xl font-bold text-gray-900">{data.length}</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Avg/Transaction</p>
          <p className="text-2xl font-bold text-gray-900">
            ${(totalAmount / data.reduce((sum, item) => sum + item.count, 0)).toFixed(2)}
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl">
          <p className="text-sm text-gray-500">Top Category</p>
          <p className="text-2xl font-bold text-gray-900">
            {data.reduce((max, item) => item.amount > max.amount ? item : max).category}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ExpenseChart;