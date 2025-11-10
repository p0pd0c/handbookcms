import React from 'react';
import { ListItem } from '@/types/handbook';

interface RangerListProps {
  items: ListItem[];
  className?: string;
}

export const RangerList: React.FC<RangerListProps> = ({ items, className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <div key={index}>
          <div className="ranger-list-item">
            <div className="ranger-bullet" />
            <p className="text-xs text-ranger-dark-500 leading-relaxed flex-1">
              {item.text}
            </p>
          </div>
          
          {item.subitems && item.subitems.length > 0 && (
            <div className="ml-6 mt-1 space-y-1">
              {item.subitems.map((subitem, subIndex) => (
                <div key={subIndex} className="ranger-list-item">
                  <div className="w-1 h-1 rounded-full bg-ranger-dark-400 mt-1.5 flex-shrink-0" />
                  <p className="text-xs text-ranger-dark-400 leading-relaxed flex-1">
                    {subitem}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
