'use client';

import { ElementType, memo } from 'react';
import { twMerge } from 'tailwind-merge';

interface ProcessStepProps {
  icon: ElementType;
  stepNumber: number;
  title: string;
  description: string;
  details?: string[];
  showConnector?: boolean;
  className?: string;
}

function ProcessStep({
  icon: Icon,
  stepNumber,
  title,
  description,
  details = [],
  showConnector = false,
  className,
}: ProcessStepProps) {
  const containerClasses = twMerge('relative', className);

  return (
    <div className={containerClasses}>
      {showConnector && (
        <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-purple-400 to-purple-200 transform translate-x-4 -translate-y-1/2" />
      )}

      <div className="text-center">
        <div
          className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4"
          style={{ backgroundColor: '#8821f4' }}
        >
          <Icon className="w-8 h-8 text-white" />
        </div>

        <div className="text-sm font-bold text-purple-600 mb-2">STEP {stepNumber}</div>

        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>

        <p className="text-gray-600 mb-4">{description}</p>

        {details.length > 0 && (
          <ul className="text-sm text-gray-500 space-y-1">
            {details.map((detail, index) => (
              <li key={index} className="flex items-center justify-center">
                <div className="w-1 h-1 bg-purple-400 rounded-full mr-2" />
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default memo(ProcessStep);
