import React from 'react';
import { CoverPage as CoverPageType } from '@/types/handbook';
import { PageContainer } from '../ui';

interface CoverPageProps {
  page: CoverPageType;
}

export const CoverPage: React.FC<CoverPageProps> = ({ page }) => {
  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="text-center pt-8 px-6">
          <div className="bg-gradient-to-r from-ranger-dark-400 to-ranger-dark-500 text-ranger-gold-200 py-2 px-4 inline-block text-sm tracking-widest font-bold">
            {page.subtitle}
          </div>
          <div className="text-xs text-ranger-dark-500 mt-2 font-semibold">
            {page.description}
          </div>
        </div>

        {/* Main Title */}
        <div className="mt-12 px-8">
          <div className="bg-gradient-to-b from-ranger-dark-400 to-ranger-dark-500 text-ranger-gold-200 py-3 text-center tracking-widest text-sm border-2 border-ranger-dark-600 font-bold">
            {page.title}
          </div>
        </div>

        {/* Badge and Logo */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            {page.badge && (
              <div className="bg-ranger-dark-500 text-ranger-gold-200 py-2 px-12 rounded-full text-2xl tracking-wider mb-8 border-2 border-ranger-dark-600 font-bold">
                {page.badge}
              </div>
            )}
            
            {/* Ranger Tab with Crossed Axes */}
            <svg className="w-48 h-48 mx-auto" viewBox="0 0 200 200">
              {/* Crossed axes */}
              <line 
                x1="50" y1="150" x2="100" y2="50" 
                stroke="#2d2d2d" 
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line 
                x1="150" y1="150" x2="100" y2="50" 
                stroke="#2d2d2d" 
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Left axe head */}
              <path 
                d="M 35 145 L 65 110 L 75 120 L 45 155 Z" 
                fill="#2d2d2d"
              />
              {/* Right axe head */}
              <path 
                d="M 165 145 L 135 110 L 125 120 L 155 155 Z" 
                fill="#2d2d2d"
              />
            </svg>
          </div>
        </div>

        {/* Footer */}
        <div className="pb-8 px-8">
          {page.footer && (
            <div className="bg-gradient-to-r from-ranger-dark-400 to-ranger-dark-500 text-ranger-gold-200 py-2 text-center text-xs tracking-widest border border-ranger-dark-600 font-bold">
              {page.footer}
            </div>
          )}
          <div className="flex justify-between mt-2 text-xs text-ranger-dark-500">
            {page.code && <span className="font-semibold">{page.code}</span>}
            {page.publisher && <span className="font-bold">{page.publisher}</span>}
            {page.note && <span className="text-[10px]">{page.note}</span>}
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
