'use client';

import React, { useState } from 'react';
import { Handbook } from '@/types/handbook';
import { PageRenderer } from './pages';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HandbookViewerProps {
  handbook: Handbook;
}

export const HandbookViewer: React.FC<HandbookViewerProps> = ({ handbook }) => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  const handleNavigate = (pageId: string) => {
    const index = handbook.pages.findIndex((p) => p.id === pageId);
    if (index !== -1) {
      setCurrentPageIndex(index);
    } else {
      // Show an alert for pages that don't exist yet
      alert(`Page "${pageId}" is not available yet. Create it in the admin panel to add this content.`);
    }
  };

  const nextPage = () => {
    if (currentPageIndex < handbook.pages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const previousPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };

  const currentPage = handbook.pages[currentPageIndex];

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <button
            onClick={previousPage}
            disabled={currentPageIndex === 0}
            className="bg-ranger-dark-500 hover:bg-ranger-dark-400 disabled:bg-ranger-dark-600 disabled:cursor-not-allowed text-ranger-gold-200 px-6 py-2 rounded font-military flex items-center gap-2 transition-colors"
          >
            <ChevronLeft size={20} />
            PREVIOUS
          </button>

          <div className="text-ranger-gold-200 px-6 py-2 font-military text-lg font-bold">
            PAGE {currentPageIndex + 1} OF {handbook.pages.length}
          </div>

          <button
            onClick={nextPage}
            disabled={currentPageIndex === handbook.pages.length - 1}
            className="bg-ranger-dark-500 hover:bg-ranger-dark-400 disabled:bg-ranger-dark-600 disabled:cursor-not-allowed text-ranger-gold-200 px-6 py-2 rounded font-military flex items-center gap-2 transition-colors"
          >
            NEXT
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Page Display */}
        <div className="flex justify-center">
          <PageRenderer page={currentPage} onNavigate={handleNavigate} />
        </div>

        {/* Keyboard Navigation Hint */}
        <div className="text-center mt-6 text-ranger-gold-200 text-sm font-military opacity-60">
          Use ← → arrow keys to navigate
        </div>
      </div>
    </div>
  );
};
