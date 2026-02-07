// components/GeneratedComponents.tsx
import React from "react";

interface GeneratedComponent {
  type: string;
  props: Record<string, any>;
}

interface GeneratedComponentsProps {
  components: GeneratedComponent[];
}

const GeneratedComponents: React.FC<GeneratedComponentsProps> = ({
  components,
}) => {
  if (!components || components.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <p className="text-gray-500">No UI components generated yet.</p>
        <p className="text-sm text-gray-400 mt-1">
          Try describing what you want to do.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {components.map((component, index) => {
        // 🔑 Tambo already gives us the rendered component
        // We just render it — NO SWITCH, NO FILTERING
        const RenderedComponent = component.props?.renderedComponent;

        if (!RenderedComponent) return null;

        return (
          <div key={index} className="rounded-lg border bg-white p-4 shadow-sm">
            <RenderedComponent />
          </div>
        );
      })}
    </div>
  );
};

export default GeneratedComponents;
