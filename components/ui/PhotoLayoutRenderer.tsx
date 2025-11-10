'use client';

import React from 'react';
import { PhotoLayout } from '@/types/handbook';

interface PhotoLayoutRendererProps {
  layout: PhotoLayout;
}

export const PhotoLayoutRenderer: React.FC<PhotoLayoutRendererProps> = ({ layout }) => {
  const { type, photos, title, description, sidebarText } = layout;

  const renderPhoto = (photo: any, index: number, className = "") => (
    <div key={index} className={`relative ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-full object-cover rounded border border-ranger-dark-400 bg-gray-200"
        onError={(e) => {
          // Fallback for broken images
          (e.target as HTMLImageElement).src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDIwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik03NS4wIDc1SDEyNS4wTDEwMC4wIDUwTDc1LjAgNzVaIiBmaWxsPSIjOUI5Qjk5Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjQwIiByPSIxMCIgZmlsbD0iIzlCOUI5OSIvPgo8dGV4dCB4PSIxMDAiIHk9IjEyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzlCOUI5OSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIj5JbWFnZSBOb3QgRm91bmQ8L3RleHQ+Cjwvc3ZnPgo=";
        }}
      />
      {photo.caption && (
        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-ranger-gold-200 p-2 text-xs">
          {photo.caption}
        </div>
      )}
    </div>
  );

  return (
    <div className="ranger-content-box mb-4">
      {title && (
        <h3 className="ranger-section-title mb-3">{title}</h3>
      )}
      
      {description && (
        <div className="text-xs text-ranger-dark-500 mb-4 leading-relaxed">
          {description}
        </div>
      )}

      {type === 'single-with-sidebar' && photos.length > 0 && (
        <div className="flex gap-4">
          {/* Photo */}
          <div className="flex-1">
            {renderPhoto(photos[0], 0, "h-40")}
          </div>
          
          {/* Sidebar Text */}
          {sidebarText && (
            <div className="w-1/3 text-xs text-ranger-dark-500 leading-relaxed">
              <div className="bg-ranger-tan-300 p-3 rounded border border-ranger-dark-400">
                {sidebarText}
              </div>
            </div>
          )}
        </div>
      )}

      {type === 'single-full-width' && photos.length > 0 && (
        <div className="w-full">
          {renderPhoto(photos[0], 0, "h-48")}
        </div>
      )}

      {type === 'photo-grid' && (
        <div className="grid grid-cols-2 gap-3">
          {photos.slice(0, 4).map((photo, index) => 
            renderPhoto(photo, index, "h-32")
          )}
        </div>
      )}
    </div>
  );
};

// Photo upload placeholder component for editor
export const PhotoPlaceholder: React.FC<{ 
  onClick?: () => void;
  className?: string;
}> = ({ onClick, className = "h-32" }) => (
  <div 
    className={`border-2 border-dashed border-ranger-dark-400 rounded bg-ranger-tan-200 flex flex-col items-center justify-center cursor-pointer hover:bg-ranger-tan-300 transition-colors ${className}`}
    onClick={onClick}
  >
    <div className="text-ranger-dark-500 text-center">
      <div className="text-2xl mb-2">📷</div>
      <div className="text-xs font-bold">CLICK TO ADD PHOTO</div>
      <div className="text-[10px] mt-1">Upload image or enter URL</div>
    </div>
  </div>
);