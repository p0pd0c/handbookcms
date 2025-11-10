import React from 'react';

interface RangerHeaderProps {
  children: React.ReactNode;
  variant?: 'full' | 'section' | 'subsection';
  className?: string;
}

export const RangerHeader: React.FC<RangerHeaderProps> = ({ 
  children, 
  variant = 'full',
  className = '' 
}) => {
  const variantClass = {
    full: 'ranger-header-full',
    section: 'ranger-section-title',
    subsection: 'ranger-subsection-title'
  }[variant];

  return (
    <div className={`${variantClass} ${className}`}>
      {children}
    </div>
  );
};
