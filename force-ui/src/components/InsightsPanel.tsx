
import React from 'react';
import { z } from 'zod';

const InsightsPanelSchema = z.object({
  expenseData: z.array(z.object({
    category: z.string(),
    amount: z.number(),
    date: z.string(),
  })).optional(),
});

type InsightsPanelProps = z.infer<typeof InsightsPanelSchema>;

function InsightsPanel({ expenseData = [] }: InsightsPanelProps) {
  const generateInsights = () => {
    if (expenseData.length === 0) {
      return [
        {
          id: '1',
          title: 'No expense data yet',
          description: 'Add some expenses to see personalized insights.',
          type: 'recommendation' as const,
          impact: 'medium' as const,
          category: 'General'
        }
      ];
    }

    const total = expenseData.reduce((sum, item) => sum + item.amount, 0);
    const byCategory = expenseData.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
    const avgPerExpense = total / expenseData.length;

    return [
      {
        id: '1',
        title: `You've spent $${total.toFixed(2)} total`,
        description: `${expenseData.length} expenses tracked with average of $${avgPerExpense.toFixed(2)} per expense.`,
        type: 'trend' as const,
        impact: 'high' as const,
        category: 'Overview'
      },
      {
        id: '2',
        title: `Top category: ${topCategory?.[0] || 'N/A'}`,
        description: `You spent $${topCategory?.[1].toFixed(2) || '0'} in this category.`,
        type: 'alert' as const,
        impact: 'medium' as const,
        category: topCategory?.[0] || 'General'
      },
      expenseData.length > 5 ? {
        id: '3',
        title: 'Potential monthly savings',
        description: 'Based on your spending patterns, you could save 15-20% by optimizing frequent categories.',
        type: 'saving' as const,
        impact: 'high' as const,
        category: 'Optimization'
      } : {
        id: '3',
        title: 'Add more data for better insights',
        description: 'Track 5+ expenses to get personalized saving recommendations.',
        type: 'recommendation' as const,
        impact: 'low' as const,
        category: 'General'
      }
    ].filter(Boolean);
  };

  const insights = generateInsights();

  const getTypeIcon = (type: 'saving' | 'alert' | 'trend' | 'recommendation') => {
    const icons = {
      saving: (
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      ),
      alert: (
        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
      ),
      trend: (
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
      ),
      recommendation: (
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      )
    };
    return icons[type];
  };

  const getImpactBadge = (impact: 'high' | 'medium' | 'low') => {
    const styles = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-gray-100 text-gray-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[impact]}`}>
        {impact.charAt(0).toUpperCase() + impact.slice(1)} Impact
      </span>
    );
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-6 text-white animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold">AI Insights</h3>
            <p className="text-sm text-gray-300">Personalized analysis of your spending</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-300">Expenses Tracked</p>
          <p className="text-2xl font-bold text-green-400">{expenseData.length}</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all"
          >
            <div className="flex items-start gap-3">
              {getTypeIcon(insight.type)}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{insight.title}</h4>
                  {getImpactBadge(insight.impact)}
                </div>
                <p className="text-sm text-gray-300 mb-3">{insight.description}</p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-gray-700 rounded-lg text-xs text-gray-300">
                    {insight.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-gray-700">
        <h4 className="font-medium text-white mb-3">Live Recommendations</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Track expenses for 7 days to unlock trend analysis
          </li>
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Set monthly budgets for top spending categories
          </li>
          <li className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Export data weekly for better financial planning
          </li>
        </ul>
      </div>
    </div>
  );
}

export default InsightsPanel;
