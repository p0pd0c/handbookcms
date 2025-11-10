import React from 'react';
import { ContentPage as ContentPageType } from '@/types/handbook';
import { PageContainer, RangerHeader, ContentSection } from '../ui';

interface ContentPageProps {
  page: ContentPageType;
}

export const ContentPage: React.FC<ContentPageProps> = ({ page }) => {
  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="px-6 pt-6">
          <div className="ml-6">
            <RangerHeader variant="full">
              <div className="flex justify-between items-center">
                <span>{page.title}</span>
                {page.badge && (
                  <span className="text-2xl font-bold">{page.badge}</span>
                )}
              </div>
            </RangerHeader>
            {page.subtitle && (
              <div className="bg-ranger-dark-500 text-ranger-gold-100 py-1 px-4 text-xs tracking-wide">
                {page.subtitle}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6 mt-4">
          <div className="ml-6 space-y-4">
            {page.content.sections.map((section, index) => (
              <ContentSection key={index} section={section} />
            ))}
          </div>
        </div>

        {/* Page Number */}
        <div className="px-6 pb-4">
          <div className="ml-6 text-right">
            <span className="text-xs text-ranger-dark-400 font-bold">
              {page.pageNumber}
            </span>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
