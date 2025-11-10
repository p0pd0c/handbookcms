import React from 'react';
import { Section } from '@/types/handbook';
import { RangerHeader } from './RangerHeader';
import { StepList } from './StepList';
import { RangerTable } from './RangerTable';
import { RangerList } from './RangerList';
import { PhotoLayoutRenderer } from './PhotoLayoutRenderer';

interface ContentSectionProps {
  section: Section;
  className?: string;
}

export const ContentSection: React.FC<ContentSectionProps> = ({ 
  section, 
  className = '' 
}) => {
  const renderContent = () => {
    switch (section.type) {
      case 'text':
        return (
          <div className={className}>
            {section.title && (
              <h3 className="font-bold text-ranger-dark-500 mb-2 text-sm">
                {section.title}
              </h3>
            )}
            {section.content && (
              <p className="text-xs text-ranger-dark-400 leading-relaxed whitespace-pre-wrap">
                {section.content}
              </p>
            )}
          </div>
        );

      case 'steps':
        return (
          <div className={className}>
            {section.title && (
              <RangerHeader variant="subsection" className="mb-3">
                {section.title}
              </RangerHeader>
            )}
            {section.steps && <StepList steps={section.steps} />}
          </div>
        );

      case 'table':
        return (
          <div className={className}>
            {section.title && (
              <h3 className="font-bold text-ranger-dark-500 mb-2 text-sm">
                {section.title}
              </h3>
            )}
            {section.table && <RangerTable data={section.table} />}
          </div>
        );

      case 'list':
        return (
          <div className={className}>
            {section.title && (
              <h3 className="font-bold text-ranger-dark-500 mb-2 text-sm">
                {section.title}
              </h3>
            )}
            {section.items && <RangerList items={section.items} />}
          </div>
        );

      case 'subsection':
        return (
          <div className={className}>
            {section.title && (
              <RangerHeader variant="subsection" className="mb-3">
                {section.title}
              </RangerHeader>
            )}
            {section.content && (
              <p className="text-xs text-ranger-dark-400 leading-relaxed mb-3 whitespace-pre-wrap">
                {section.content}
              </p>
            )}
            {section.subsections && (
              <div className="space-y-4">
                {section.subsections.map((subsection, index) => (
                  <ContentSection key={index} section={subsection} />
                ))}
              </div>
            )}
          </div>
        );

      case 'photo-layout':
        return (
          <div className={className}>
            {section.photoLayout && <PhotoLayoutRenderer layout={section.photoLayout} />}
          </div>
        );

      default:
        return null;
    }
  };

  return renderContent();
};
