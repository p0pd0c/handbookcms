import React from 'react';
import { Step } from '@/types/handbook';
import { StepIndicator } from './StepIndicator';

interface StepListProps {
  steps: Step[];
  className?: string;
}

export const StepList: React.FC<StepListProps> = ({ steps, className = '' }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {steps.map((step, index) => (
        <div key={index} className="ranger-content-box">
          <div className="flex items-start gap-3">
            <StepIndicator number={step.number} />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-ranger-dark-500 mb-1.5 text-sm">
                {step.title}
              </h3>
              <p className="text-xs text-ranger-dark-400 leading-relaxed">
                {step.content}
              </p>
              
              {step.substeps && step.substeps.length > 0 && (
                <div className="mt-3 ml-2 space-y-2 border-l-2 border-ranger-dark-300 pl-3">
                  {step.substeps.map((substep, subIndex) => (
                    <div key={subIndex} className="flex items-start gap-2">
                      <StepIndicator number={substep.number} size="sm" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-ranger-dark-500 text-xs mb-1">
                          {substep.title}
                        </h4>
                        <p className="text-[11px] text-ranger-dark-400 leading-relaxed">
                          {substep.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
