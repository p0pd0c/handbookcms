import React from 'react';

interface StepIndicatorProps {
  number: string | number;
  size?: 'sm' | 'md';
  className?: string;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ 
  number, 
  size = 'md',
  className = '' 
}) => {
  const sizeClass = size === 'sm' ? 'step-indicator-sm' : 'step-indicator';
  
  return (
    <div className={`${sizeClass} ${className}`}>
      {number}
    </div>
  );
};
