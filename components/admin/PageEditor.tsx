'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Page, ContentPage, Section, Step, Table, ListItem, TableRow, CoverPage, TOCPage, TOCItem, PhotoLayout, PhotoItem } from '@/types/handbook';
import { Plus, Trash2, MoveUp, MoveDown, Camera, Image, Upload } from 'lucide-react';
import { PhotoLayoutEditor } from './PhotoLayoutEditor';

interface PageEditorProps {
  page: Page;
  onUpdate: (page: Page) => void;
  onDelete: () => void;
}

export const PageEditor: React.FC<PageEditorProps> = ({
  page,
  onUpdate,
  onDelete,
}) => {
  const [editedPage, setEditedPage] = useState<Page>(page);

  // Update local state when page prop changes
  useEffect(() => {
    setEditedPage(page);
  }, [page]);

  const handleBasicInfoChange = (field: string, value: string) => {
    setEditedPage({ ...editedPage, [field]: value });
  };

  const addSection = () => {
    if (editedPage.type === 'content') {
      const contentPage = editedPage as ContentPage;
      const newSection: Section = {
        type: 'text',
        title: 'New Section',
        content: '',
      };
      
      setEditedPage({
        ...contentPage,
        content: {
          sections: [...contentPage.content.sections, newSection],
        },
      });
    }
  };

  const updateSection = (index: number, section: Section) => {
    if (editedPage.type === 'content') {
      const contentPage = editedPage as ContentPage;
      const newSections = [...contentPage.content.sections];
      newSections[index] = section;
      
      setEditedPage({
        ...contentPage,
        content: { sections: newSections },
      });
    }
  };

  const deleteSection = (index: number) => {
    if (editedPage.type === 'content') {
      const contentPage = editedPage as ContentPage;
      const newSections = contentPage.content.sections.filter(
        (_, i) => i !== index
      );
      
      setEditedPage({
        ...contentPage,
        content: { sections: newSections },
      });
    }
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    if (editedPage.type === 'content') {
      const contentPage = editedPage as ContentPage;
      const newSections = [...contentPage.content.sections];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      
      if (targetIndex >= 0 && targetIndex < newSections.length) {
        [newSections[index], newSections[targetIndex]] = [
          newSections[targetIndex],
          newSections[index],
        ];
        
        setEditedPage({
          ...contentPage,
          content: { sections: newSections },
        });
      }
    }
  };

  const handleSave = () => {
    onUpdate(editedPage);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Edit Page</h2>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold"
          >
            SAVE
          </button>
          <button
            onClick={onDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold"
          >
            DELETE PAGE
          </button>
        </div>
      </div>

      {/* Page Editor */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Page ID
          </label>
          <input
            type="text"
            value={editedPage.id}
            onChange={(e) => handleBasicInfoChange('id', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>

        {editedPage.type === 'cover' && (
          <CoverPageEditor
            page={editedPage as CoverPage}
            onChange={setEditedPage}
          />
        )}

        {editedPage.type === 'toc' && (
          <TOCPageEditor
            page={editedPage as TOCPage}
            onChange={setEditedPage}
          />
        )}

        {(editedPage.type === 'content' || editedPage.type === 'reference') && (
          <>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={(editedPage as ContentPage).title}
                onChange={(e) => handleBasicInfoChange('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Subtitle (Optional)
              </label>
              <input
                type="text"
                value={(editedPage as ContentPage).subtitle || ''}
                onChange={(e) =>
                  handleBasicInfoChange('subtitle', e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Badge (Optional)
              </label>
              <input
                type="text"
                value={(editedPage as ContentPage).badge || ''}
                onChange={(e) =>
                  handleBasicInfoChange('badge', e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Page Number
              </label>
              <input
                type="number"
                value={(editedPage as ContentPage).pageNumber}
                onChange={(e) =>
                  handleBasicInfoChange('pageNumber', e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />
            </div>
          </>
        )}
      </div>

      {/* Sections */}
      {(editedPage.type === 'content' || editedPage.type === 'reference') && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Sections</h3>
            <button
              onClick={addSection}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <Plus size={16} />
              ADD SECTION
            </button>
          </div>

          <div className="space-y-4">
            {(editedPage as ContentPage).content.sections.map(
              (section, index) => (
                <SectionEditor
                  key={`${editedPage.id}-section-${index}`}
                  section={section}
                  onUpdate={(s) => updateSection(index, s)}
                  onDelete={() => deleteSection(index)}
                  onMoveUp={() => moveSection(index, 'up')}
                  onMoveDown={() => moveSection(index, 'down')}
                  canMoveUp={index > 0}
                  canMoveDown={
                    index < (editedPage as ContentPage).content.sections.length - 1
                  }
                />
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};

interface SectionEditorProps {
  section: Section;
  onUpdate: (section: Section) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

const SectionEditor: React.FC<SectionEditorProps> = ({
  section,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}) => {
  const [editedSection, setEditedSection] = useState(section);

  // Sync local state when section prop changes
  useEffect(() => {
    setEditedSection(section);
  }, [section]);

  const handleChange = (field: string, value: any) => {
    const updated = { ...editedSection, [field]: value };
    setEditedSection(updated);
    onUpdate(updated);
  };

  return (
    <div className="border border-gray-300 rounded p-4 bg-gray-50">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Section Type
          </label>
                    <select
            value={section.type}
            onChange={(e) => onUpdate({ ...section, type: e.target.value as Section['type'] })}
            className="px-3 py-2 border border-gray-300 rounded"
          >
            <option value="text">Text</option>
            <option value="steps">Steps</option>
            <option value="table">Table</option>
            <option value="list">List</option>
            <option value="subsection">Subsection</option>
            <option value="photo-layout">Photo Layout</option>
          </select>
        </div>

        <div className="flex gap-2">
          {canMoveUp && (
            <button
              onClick={onMoveUp}
              className="p-2 text-gray-600 hover:text-gray-800"
            >
              <MoveUp size={16} />
            </button>
          )}
          {canMoveDown && (
            <button
              onClick={onMoveDown}
              className="p-2 text-gray-600 hover:text-gray-800"
            >
              <MoveDown size={16} />
            </button>
          )}
          <button
            onClick={onDelete}
            className="p-2 text-red-600 hover:text-red-800"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {(editedSection.type === 'text' ||
          editedSection.type === 'list' ||
          editedSection.type === 'subsection' ||
          editedSection.type === 'photo-layout') && (
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Title (Optional)
            </label>
            <input
              type="text"
              value={editedSection.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
        )}

        {(editedSection.type === 'text' ||
          editedSection.type === 'subsection') && (
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Content
            </label>
            <textarea
              value={editedSection.content || ''}
              onChange={(e) => handleChange('content', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded h-32"
            />
          </div>
        )}

        {editedSection.type === 'steps' && (
          <StepsEditor
            steps={editedSection.steps || []}
            onChange={(steps) => handleChange('steps', steps)}
          />
        )}

        {editedSection.type === 'table' && (
          <TableEditor
            table={editedSection.table}
            onChange={(table) => handleChange('table', table)}
          />
        )}

        {editedSection.type === 'list' && (
          <ListEditor
            items={editedSection.items || []}
            onChange={(items) => handleChange('items', items)}
          />
        )}

        {editedSection.type === 'photo-layout' && (
          <PhotoLayoutEditor
            photoLayout={editedSection.photoLayout || {
              type: 'single-with-sidebar',
              photos: []
            }}
            onChange={(photoLayout) => handleChange('photoLayout', photoLayout)}
          />
        )}
      </div>
    </div>
  );
};

// Steps Editor Component
interface StepsEditorProps {
  steps: Step[];
  onChange: (steps: Step[]) => void;
}

const StepsEditor: React.FC<StepsEditorProps> = ({ steps, onChange }) => {
  const addStep = () => {
    const newStep: Step = {
      number: (steps.length + 1).toString(),
      title: 'New Step',
      content: '',
    };
    onChange([...steps, newStep]);
  };

  const updateStep = (index: number, field: keyof Step, value: any) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    onChange(newSteps);
  };

  const deleteStep = (index: number) => {
    onChange(steps.filter((_, i) => i !== index));
  };

  const addSubstep = (stepIndex: number) => {
    const newSubstep: Step = {
      number: steps[stepIndex].substeps?.length ? 
        `${steps[stepIndex].number}${String.fromCharCode(97 + steps[stepIndex].substeps!.length)}` :
        `${steps[stepIndex].number}a`,
      title: 'New Substep',
      content: '',
    };
    const newSteps = [...steps];
    newSteps[stepIndex].substeps = [...(newSteps[stepIndex].substeps || []), newSubstep];
    onChange(newSteps);
  };

  const updateSubstep = (stepIndex: number, substepIndex: number, field: keyof Step, value: any) => {
    const newSteps = [...steps];
    if (!newSteps[stepIndex].substeps) return;
    newSteps[stepIndex].substeps![substepIndex] = {
      ...newSteps[stepIndex].substeps![substepIndex],
      [field]: value
    };
    onChange(newSteps);
  };

  const deleteSubstep = (stepIndex: number, substepIndex: number) => {
    const newSteps = [...steps];
    if (!newSteps[stepIndex].substeps) return;
    newSteps[stepIndex].substeps = newSteps[stepIndex].substeps!.filter((_, i) => i !== substepIndex);
    onChange(newSteps);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-bold text-gray-700">Steps</label>
        <button
          type="button"
          onClick={addStep}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
        >
          <Plus size={14} />
          Add Step
        </button>
      </div>
      
      {steps.map((step, stepIndex) => (
        <div key={stepIndex} className="border border-gray-200 rounded p-3 bg-white">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-bold text-sm">Step {stepIndex + 1}</h4>
            <button
              type="button"
              onClick={() => deleteStep(stepIndex)}
              className="text-red-600 hover:text-red-800 p-1"
            >
              <Trash2 size={14} />
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Number</label>
              <input
                type="text"
                value={step.number}
                onChange={(e) => updateStep(stepIndex, 'number', e.target.value)}
                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Title</label>
              <input
                type="text"
                value={step.title}
                onChange={(e) => updateStep(stepIndex, 'title', e.target.value)}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Content</label>
              <textarea
                value={step.content}
                onChange={(e) => updateStep(stepIndex, 'content', e.target.value)}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded h-20"
              />
            </div>

            {/* Substeps */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-gray-600">Substeps</label>
                <button
                  type="button"
                  onClick={() => addSubstep(stepIndex)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs"
                >
                  Add Substep
                </button>
              </div>
              
              {step.substeps?.map((substep, substepIndex) => (
                <div key={substepIndex} className="border border-gray-100 rounded p-2 mb-2 bg-gray-50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-500">Substep {substepIndex + 1}</span>
                    <button
                      type="button"
                      onClick={() => deleteSubstep(stepIndex, substepIndex)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Number"
                      value={substep.number}
                      onChange={(e) => updateSubstep(stepIndex, substepIndex, 'number', e.target.value)}
                      className="w-20 px-2 py-1 text-xs border border-gray-300 rounded"
                    />
                    <input
                      type="text"
                      placeholder="Title"
                      value={substep.title}
                      onChange={(e) => updateSubstep(stepIndex, substepIndex, 'title', e.target.value)}
                      className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                    />
                    <textarea
                      placeholder="Content"
                      value={substep.content}
                      onChange={(e) => updateSubstep(stepIndex, substepIndex, 'content', e.target.value)}
                      className="w-full px-2 py-1 text-xs border border-gray-300 rounded h-16"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Table Editor Component
interface TableEditorProps {
  table?: Table;
  onChange: (table: Table) => void;
}

const TableEditor: React.FC<TableEditorProps> = ({ table, onChange }) => {
  const currentTable = table || { headers: ['Header 1'], rows: [{ 'Header 1': 'Cell 1' }] };

  const addColumn = () => {
    const newHeader = `Header ${currentTable.headers.length + 1}`;
    const newHeaders = [...currentTable.headers, newHeader];
    const newRows = currentTable.rows.map(row => ({
      ...row,
      [newHeader]: ''
    }));
    onChange({ headers: newHeaders, rows: newRows });
  };

  const removeColumn = (headerIndex: number) => {
    const headerToRemove = currentTable.headers[headerIndex];
    const newHeaders = currentTable.headers.filter((_, i) => i !== headerIndex);
    const newRows = currentTable.rows.map(row => {
      const { [headerToRemove]: removed, ...rest } = row;
      return rest;
    });
    onChange({ headers: newHeaders, rows: newRows });
  };

  const updateHeader = (index: number, value: string) => {
    const oldHeader = currentTable.headers[index];
    const newHeaders = [...currentTable.headers];
    newHeaders[index] = value;
    
    const newRows = currentTable.rows.map(row => {
      const { [oldHeader]: oldValue, ...rest } = row;
      return { ...rest, [value]: oldValue };
    });
    
    onChange({ headers: newHeaders, rows: newRows });
  };

  const addRow = () => {
    const newRow: TableRow = {};
    currentTable.headers.forEach(header => {
      newRow[header] = '';
    });
    onChange({ ...currentTable, rows: [...currentTable.rows, newRow] });
  };

  const removeRow = (rowIndex: number) => {
    const newRows = currentTable.rows.filter((_, i) => i !== rowIndex);
    onChange({ ...currentTable, rows: newRows });
  };

  const updateCell = (rowIndex: number, header: string, value: string) => {
    const newRows = [...currentTable.rows];
    newRows[rowIndex] = { ...newRows[rowIndex], [header]: value };
    onChange({ ...currentTable, rows: newRows });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-bold text-gray-700">Table</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={addColumn}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
          >
            Add Column
          </button>
          <button
            type="button"
            onClick={addRow}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
          >
            Add Row
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              {currentTable.headers.map((header, headerIndex) => (
                <th key={headerIndex} className="border border-gray-300 p-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={header}
                      onChange={(e) => updateHeader(headerIndex, e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                    />
                    {currentTable.headers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeColumn(headerIndex)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentTable.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {currentTable.headers.map((header) => (
                  <td key={header} className="border border-gray-300 p-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={row[header] || ''}
                        onChange={(e) => updateCell(rowIndex, header, e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                      />
                      {rowIndex === currentTable.rows.length - 1 && (
                        <button
                          type="button"
                          onClick={() => removeRow(rowIndex)}
                          className="text-red-600 hover:text-red-800 p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// List Editor Component
interface ListEditorProps {
  items: ListItem[];
  onChange: (items: ListItem[]) => void;
}

const ListEditor: React.FC<ListEditorProps> = ({ items, onChange }) => {
  const addItem = () => {
    const newItem: ListItem = {
      text: 'New list item',
      subitems: []
    };
    onChange([...items, newItem]);
  };

  const updateItem = (index: number, text: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], text };
    onChange(newItems);
  };

  const deleteItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const addSubitem = (itemIndex: number) => {
    const newItems = [...items];
    if (!newItems[itemIndex].subitems) {
      newItems[itemIndex].subitems = [];
    }
    newItems[itemIndex].subitems!.push('New subitem');
    onChange(newItems);
  };

  const updateSubitem = (itemIndex: number, subitemIndex: number, value: string) => {
    const newItems = [...items];
    if (newItems[itemIndex].subitems) {
      newItems[itemIndex].subitems![subitemIndex] = value;
      onChange(newItems);
    }
  };

  const deleteSubitem = (itemIndex: number, subitemIndex: number) => {
    const newItems = [...items];
    if (newItems[itemIndex].subitems) {
      newItems[itemIndex].subitems = newItems[itemIndex].subitems!.filter((_, i) => i !== subitemIndex);
      onChange(newItems);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-bold text-gray-700">List Items</label>
        <button
          type="button"
          onClick={addItem}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
        >
          <Plus size={14} />
          Add Item
        </button>
      </div>

      {items.map((item, itemIndex) => (
        <div key={itemIndex} className="border border-gray-200 rounded p-3 bg-white">
          <div className="flex gap-2 items-start mb-3">
            <div className="flex-1">
              <textarea
                value={item.text}
                onChange={(e) => updateItem(itemIndex, e.target.value)}
                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                rows={2}
              />
            </div>
            <button
              type="button"
              onClick={() => deleteItem(itemIndex)}
              className="text-red-600 hover:text-red-800 p-1"
            >
              <Trash2 size={14} />
            </button>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-gray-600">Subitems</label>
              <button
                type="button"
                onClick={() => addSubitem(itemIndex)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs"
              >
                Add Subitem
              </button>
            </div>

            {item.subitems?.map((subitem, subitemIndex) => (
              <div key={subitemIndex} className="flex gap-2 items-center mb-2 ml-4">
                <input
                  type="text"
                  value={subitem}
                  onChange={(e) => updateSubitem(itemIndex, subitemIndex, e.target.value)}
                  className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded"
                />
                <button
                  type="button"
                  onClick={() => deleteSubitem(itemIndex, subitemIndex)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// Cover Page Editor Component
interface CoverPageEditorProps {
  page: CoverPage;
  onChange: (page: Page) => void;
}

const CoverPageEditor: React.FC<CoverPageEditorProps> = ({ page, onChange }) => {
  const handleChange = (field: keyof CoverPage, value: string) => {
    onChange({ ...page, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          value={page.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Subtitle
        </label>
        <input
          type="text"
          value={page.subtitle}
          onChange={(e) => handleChange('subtitle', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Description
        </label>
        <input
          type="text"
          value={page.description}
          onChange={(e) => handleChange('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Badge (Optional)
        </label>
        <input
          type="text"
          value={page.badge || ''}
          onChange={(e) => handleChange('badge', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Footer (Optional)
        </label>
        <input
          type="text"
          value={page.footer || ''}
          onChange={(e) => handleChange('footer', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Code (Optional)
        </label>
        <input
          type="text"
          value={page.code || ''}
          onChange={(e) => handleChange('code', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Publisher (Optional)
        </label>
        <input
          type="text"
          value={page.publisher || ''}
          onChange={(e) => handleChange('publisher', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Note (Optional)
        </label>
        <input
          type="text"
          value={page.note || ''}
          onChange={(e) => handleChange('note', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>
    </div>
  );
};

// TOC Page Editor Component
interface TOCPageEditorProps {
  page: TOCPage;
  onChange: (page: Page) => void;
}

const TOCPageEditor: React.FC<TOCPageEditorProps> = ({ page, onChange }) => {
  const handleChange = (field: keyof TOCPage, value: any) => {
    onChange({ ...page, [field]: value });
  };

  const addTOCItem = () => {
    const newItem: TOCItem = {
      id: `item-${Date.now()}`,
      title: 'New Item',
      page: 1,
      level: 0,
    };
    handleChange('items', [...page.items, newItem]);
  };

  const updateTOCItem = (index: number, field: keyof TOCItem, value: any) => {
    const newItems = [...page.items];
    newItems[index] = { ...newItems[index], [field]: value };
    handleChange('items', newItems);
  };

  const deleteTOCItem = (index: number) => {
    const newItems = page.items.filter((_, i) => i !== index);
    handleChange('items', newItems);
  };

  const addReference = () => {
    const newReferences = [...(page.references || []), 'New Reference'];
    handleChange('references', newReferences);
  };

  const updateReference = (index: number, value: string) => {
    const newReferences = [...(page.references || [])];
    newReferences[index] = value;
    handleChange('references', newReferences);
  };

  const deleteReference = (index: number) => {
    const newReferences = (page.references || []).filter((_, i) => i !== index);
    handleChange('references', newReferences);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          value={page.title}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      {/* TOC Items */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Table of Contents Items</h3>
          <button
            type="button"
            onClick={addTOCItem}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <Plus size={16} />
            Add Item
          </button>
        </div>

        <div className="space-y-3">
          {page.items.map((item, index) => (
            <div key={`${page.id}-toc-item-${index}`} className="border border-gray-300 rounded p-4 bg-gray-50">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-sm">Item {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => deleteTOCItem(index)}
                  className="text-red-600 hover:text-red-800 p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">ID</label>
                  <input
                    type="text"
                    value={item.id}
                    onChange={(e) => updateTOCItem(index, 'id', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateTOCItem(index, 'title', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Page</label>
                  <input
                    type="number"
                    value={item.page}
                    onChange={(e) => updateTOCItem(index, 'page', parseInt(e.target.value))}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Level</label>
                  <select
                    value={item.level}
                    onChange={(e) => updateTOCItem(index, 'level', parseInt(e.target.value))}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                  >
                    <option value={0}>Main Section</option>
                    <option value={1}>Subsection</option>
                    <option value={2}>Sub-subsection</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* References */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">References</h3>
          <button
            type="button"
            onClick={addReference}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <Plus size={16} />
            Add Reference
          </button>
        </div>

        <div className="space-y-2">
          {(page.references || []).map((reference, index) => (
            <div key={`${page.id}-ref-${index}`} className="flex gap-2 items-center">
              <input
                type="text"
                value={reference}
                onChange={(e) => updateReference(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded"
                placeholder="Reference text"
              />
              <button
                type="button"
                onClick={() => deleteReference(index)}
                className="text-red-600 hover:text-red-800 p-2"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4">Mission Information Resources</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Resources Title
            </label>
            <input
              type="text"
              value={page.resources?.title || ''}
              onChange={(e) => handleChange('resources', { 
                title: e.target.value,
                web: page.resources?.web || '',
                contact: page.resources?.contact || ''
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Web Info
            </label>
            <input
              type="text"
              value={page.resources?.web || ''}
              onChange={(e) => handleChange('resources', { 
                title: page.resources?.title || '',
                web: e.target.value,
                contact: page.resources?.contact || ''
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              placeholder="website.com • email@domain.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Contact Info (Optional)
            </label>
            <input
              type="text"
              value={page.resources?.contact || ''}
              onChange={(e) => handleChange('resources', { 
                title: page.resources?.title || '',
                web: page.resources?.web || '',
                contact: e.target.value
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              placeholder="Additional contact information"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
