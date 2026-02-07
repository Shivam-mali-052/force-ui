// components/ExplanationPanel.tsx
import React from 'react';
import { z } from 'zod';

const ExplanationPanelSchema = z.object({
  componentName: z.string(),
  reason: z.string(),
  timestamp: z.string().optional(),
  confidence: z.number().min(0).max(1).optional(),
});

type ExplanationPanelProps = z.infer<typeof ExplanationPanelSchema>;

function ExplanationPanel({
  componentName,
  reason,
  timestamp = new Date().toLocaleTimeString(),
  confidence = 0.85
}: ExplanationPanelProps) {
  const getConfidenceColor = (conf: number) => {
    if (conf >= 0.8) return 'bg-green-500';
    if (conf >= 0.6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getConfidenceText = (conf: number) => {
    if (conf >= 0.8) return 'High confidence';
    if (conf >= 0.6) return 'Medium confidence';
    return 'Low confidence';
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-sm p-6 border border-gray-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Why this component appeared</h3>
          <p className="text-sm text-gray-500">AI-generated explanation</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Component</span>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">
              {componentName}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Generated at</span>
            <span className="text-sm font-medium text-gray-900">{timestamp}</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Reasoning</h4>
          <p className="text-gray-800 leading-relaxed">{reason}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-gray-700">AI Confidence</h4>
            <span className={`px-3 py-1 rounded-lg text-sm font-medium ${getConfidenceColor(confidence)} text-white`}>
              {(confidence * 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getConfidenceColor(confidence)}`}
                style={{ width: `${confidence * 100}%` }}
              />
            </div>
            <span className="text-sm text-gray-500">{getConfidenceText(confidence)}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            This component appeared because the AI understood your intent and determined it was the most appropriate interface to help you achieve your goal.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ExplanationPanel;