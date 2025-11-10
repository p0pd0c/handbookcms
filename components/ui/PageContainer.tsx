import React from 'react';
import { BindingHoles } from './BindingHoles';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`page-container ${className}`}>
      <BindingHoles />
      <div className="h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
};
