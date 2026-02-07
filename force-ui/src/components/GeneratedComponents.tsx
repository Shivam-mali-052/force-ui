import React from 'react';
import ExpenseChart from './ExpenseChart';
import ExpenseTable from './ExpenseTable';
import InsightsPanel from './InsightsPanel';
import ExplanationPanel from './ExplanationPanel';

interface GeneratedComponentsProps {
  components: Array<{
    type: string;
    props: any;
  }>;
}

const GeneratedComponents: React.FC<GeneratedComponentsProps> = ({ components }) => {
  // Get expenses from localStorage for real data
  const getExpensesFromStorage = () => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem('expenses');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const expenses = getExpensesFromStorage();

  if (!components || components.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-gray-500">No UI components generated yet.</p>
        <p className="text-sm text-gray-400 mt-1">Try describing what you want to do.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {components.map((component, index) => {
        switch (component.type) {
          case 'ExpenseChart':
            // Convert expenses to chart data format
            const chartData = expenses.length > 0 
              ? expenses.map((exp: any) => ({
                  category: exp.category,
                  amount: exp.amount,
                  count: 1,
                  trend: exp.amount * 0.9
                }))
              : [
                  { category: 'Food & Dining', amount: 450, count: 12, trend: 420 },
                  { category: 'Transportation', amount: 320, count: 8, trend: 300 },
                  { category: 'Shopping', amount: 580, count: 5, trend: 550 },
                  { category: 'Entertainment', amount: 210, count: 7, trend: 180 },
                  { category: 'Utilities', amount: 180, count: 3, trend: 175 },
                  { category: 'Healthcare', amount: 120, count: 2, trend: 100 },
                ];
            return <ExpenseChart key={index} {...component.props} data={chartData} />;
          
          case 'ExpenseTable':
            return <ExpenseTable key={index} {...component.props} expenses={expenses} />;
          
          case 'InsightsPanel':
            return <InsightsPanel key={index} {...component.props} expenseData={expenses} />;
          
          case 'ExplanationPanel':
            return <ExplanationPanel key={index} {...component.props} />;
          
          default:
            return null;
        }
      })}
    </div>
  );
};

export default GeneratedComponents;
