import React from 'react';
import { PhotoLayout, PhotoItem } from '@/types/handbook';

interface PhotoLayoutEditorProps {
  photoLayout: PhotoLayout;
  onChange: (photoLayout: PhotoLayout) => void;
}

export function PhotoLayoutEditor({ photoLayout, onChange }: PhotoLayoutEditorProps) {
  const addPhoto = () => {
    const newPhoto: PhotoItem = {
      src: '',
      alt: '',
      caption: ''
    };
    onChange({
      ...photoLayout,
      photos: [...photoLayout.photos, newPhoto]
    });
  };

  const updatePhoto = (index: number, photo: PhotoItem) => {
    const updatedPhotos = [...photoLayout.photos];
    updatedPhotos[index] = photo;
    onChange({
      ...photoLayout,
      photos: updatedPhotos
    });
  };

  const removePhoto = (index: number) => {
    onChange({
      ...photoLayout,
      photos: photoLayout.photos.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="space-y-4">
      {/* Layout Type Selector */}
      <div>
        <label className="block font-semibold mb-2">Layout Type</label>
        <select
          value={photoLayout.type}
          onChange={(e) => onChange({
            ...photoLayout,
            type: e.target.value as PhotoLayout['type']
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="single-with-sidebar">Single with Sidebar</option>
          <option value="single-full-width">Single Full Width</option>
          <option value="photo-grid">Photo Grid</option>
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="block font-semibold mb-2">Description</label>
        <textarea
          value={photoLayout.description || ''}
          onChange={(e) => onChange({
            ...photoLayout,
            description: e.target.value
          })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="Optional description for this photo layout..."
        />
      </div>

      {/* Photos */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block font-semibold">Photos</label>
          <button
            onClick={addPhoto}
            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Add Photo
          </button>
        </div>

        {photoLayout.photos.map((photo, index) => (
          <div key={index} className="border border-gray-300 rounded p-4 mb-3">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold">Photo {index + 1}</h4>
              <button
                onClick={() => removePhoto(index)}
                className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Remove
              </button>
            </div>

            <div className="space-y-3">
              {/* Photo Source */}
              <div>
                <label className="block font-medium mb-1">Image URL</label>
                <input
                  type="text"
                  value={photo.src}
                  onChange={(e) => updatePhoto(index, { ...photo, src: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              {/* Alt Text */}
              <div>
                <label className="block font-medium mb-1">Alt Text</label>
                <input
                  type="text"
                  value={photo.alt}
                  onChange={(e) => updatePhoto(index, { ...photo, alt: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Description of the image for accessibility"
                />
              </div>

              {/* Caption */}
              <div>
                <label className="block font-medium mb-1">Caption</label>
                <textarea
                  value={photo.caption}
                  onChange={(e) => updatePhoto(index, { ...photo, caption: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Photo caption that will appear below the image"
                />
              </div>

              {/* Preview */}
              {photo.src && (
                <div>
                  <label className="block font-medium mb-1">Preview</label>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="max-w-32 max-h-32 object-cover border border-gray-300 rounded"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}

        {photoLayout.photos.length === 0 && (
          <div className="text-gray-500 text-center py-8 border-2 border-dashed border-gray-300 rounded">
            No photos added yet. Click "Add Photo" to get started.
          </div>
        )}
      </div>
    </div>
  );
}