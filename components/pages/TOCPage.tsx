import React from 'react';
import { TOCPage as TOCPageType } from '@/types/handbook';
import { PageContainer, RangerHeader } from '../ui';

interface TOCPageProps {
  page: TOCPageType;
  onNavigate?: (pageId: string) => void;
}

export const TOCPage: React.FC<TOCPageProps> = ({ page, onNavigate }) => {
  return (
    <PageContainer>
      <div className="flex flex-col h-full p-6">
        {/* Header */}
        <div className="ml-6 mb-4">
          <RangerHeader variant="full">{page.title}</RangerHeader>
        </div>

        {/* TOC Items */}
        <div className="ml-6 mb-6 flex-1 overflow-y-auto">
          <div className="space-y-0.5 text-xs">
            {page.items.map((item, index) => (
              <div
                key={index}
                className={`toc-item ${item.level > 0 ? 'ml-4' : ''}`}
                onClick={() => onNavigate?.(item.id)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-ranger-dark-400 font-bold min-w-[20px]">
                    {index + 1}
                  </span>
                  <span className={`text-ranger-dark-500 ${item.level === 0 ? 'font-bold' : ''}`}>
                    {item.title}
                  </span>
                </div>
                <span className="text-ranger-dark-400 font-mono">{item.page}</span>
              </div>
            ))}
          </div>
        </div>

        {/* References Section */}
        {page.references && page.references.length > 0 && (
          <div className="ml-6 mb-4">
            <h3 className="font-bold text-ranger-dark-500 text-xs mb-2">
              UNLESS NOTED OTHERWISE
            </h3>
            <div className="text-[10px] text-ranger-dark-400 space-y-1">
              <div className="font-semibold">ALL CONTEXT PARTISAN HANDBOOK</div>
              <div>RB-07P, FEB 2011</div>
              <div className="font-bold mt-2">ADDITIONAL REFERENCES</div>
              {page.references.map((ref, index) => (
                <div key={index}>{ref}</div>
              ))}
            </div>
          </div>
        )}

        {/* Resources Section */}
        {page.resources && (
          <div className="ml-6 mt-auto">
            <div className="bg-ranger-dark-500 text-ranger-gold-200 py-2 px-3 text-xs">
              <div className="text-center mb-2 font-bold tracking-wide">
                {page.resources.title}
              </div>
              <div className="flex justify-center mb-2">
                <div className="w-12 h-12 bg-ranger-gold-200 rounded-full flex items-center justify-center">
                  <div className="text-ranger-dark-500 text-[8px] text-center leading-tight font-bold">
                    LOGO
                  </div>
                </div>
              </div>
              {page.resources.web && (
                <div className="text-center">{page.resources.web}</div>
              )}
              {page.resources.contact && (
                <div className="text-center text-[10px] mt-1">
                  {page.resources.contact}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PageContainer>
  );
};
