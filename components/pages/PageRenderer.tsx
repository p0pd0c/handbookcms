import React from 'react';
import { Page } from '@/types/handbook';
import { CoverPage } from './CoverPage';
import { TOCPage } from './TOCPage';
import { ContentPage } from './ContentPage';

interface PageRendererProps {
  page: Page;
  onNavigate?: (pageId: string) => void;
}

export const PageRenderer: React.FC<PageRendererProps> = ({ page, onNavigate }) => {
  switch (page.type) {
    case 'cover':
      return <CoverPage page={page} />;
    
    case 'toc':
      return <TOCPage page={page} onNavigate={onNavigate} />;
    
    case 'content':
      return <ContentPage page={page} />;
    
    case 'reference':
      return <ContentPage page={page as any} />;
    
    default:
      return (
        <div className="page-container flex items-center justify-center">
          <p className="text-ranger-dark-500">Unknown page type</p>
        </div>
      );
  }
};
