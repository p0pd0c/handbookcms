'use client';

import React, { useState, useRef } from 'react';
import { Handbook, Page, ContentPage, TOCPage } from '@/types/handbook';
import { PageEditor } from './PageEditor';
import { useHandbook } from '@/hooks/useHandbook';
import { syncTOCWithPages } from '@/utils/tocSync';
import { Plus, Book, FileText, List, FileImage, Download, Upload, Trash2, Copy, RefreshCw, Edit, Check, X } from 'lucide-react';

interface AdminPanelProps {
  // No props needed - everything comes from context
}

export const AdminPanel: React.FC<AdminPanelProps> = () => {
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [showNewPageDialog, setShowNewPageDialog] = useState(false);
  const [showHandbookManager, setShowHandbookManager] = useState(false);
  const [editingHandbookId, setEditingHandbookId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { 
    handbooks, 
    currentHandbook, 
    setCurrentHandbook, 
    createHandbook, 
    deleteHandbook, 
    exportHandbook, 
    importHandbook,
    saveHandbook
  } = useHandbook();

  // Early return if no handbook
  if (!currentHandbook) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl font-bold text-gray-600">No handbook selected</div>
      </div>
    );
  }

  const selectedPage = currentHandbook.pages.find((p) => p.id === selectedPageId);

  const handleUpdatePage = (updatedPage: Page) => {
    // Use selectedPageId to find the page to replace (handles ID changes correctly)
    const newPages = currentHandbook.pages.map((p) => 
      p.id === selectedPageId ? updatedPage : p
    );
    
    // Update selectedPageId if the page ID changed
    if (selectedPageId !== updatedPage.id) {
      setSelectedPageId(updatedPage.id);
    }
    
    // Update TOC for content/reference pages
    const finalPages = (updatedPage.type === 'content' || updatedPage.type === 'reference') 
      ? updateTOC(newPages) 
      : newPages;
    
    saveHandbook({ ...currentHandbook, pages: finalPages });
  };

  const handleDeletePage = () => {
    if (
      selectedPageId &&
      confirm('Are you sure you want to delete this page?')
    ) {
      const newPages = currentHandbook.pages.filter((p) => p.id !== selectedPageId);
      const updatedPages = updateTOC(newPages);
      saveHandbook({ ...currentHandbook, pages: updatedPages });
      setSelectedPageId(null);
    }
  };

  // Helper function to update TOC when pages are added/removed
  const updateTOC = (pages: Page[]) => {
    const tocPage = pages.find(p => p.type === 'toc') as TOCPage;
    if (tocPage) {
      const contentPages = pages.filter(p => p.type === 'content' || p.type === 'reference');
      const updatedTOCItems = contentPages.map((page, index) => ({
        id: page.id,
        title: page.title,
        page: (page as ContentPage).pageNumber || index + 1,
        level: 0
      }));
      
      const updatedTOC = {
        ...tocPage,
        items: updatedTOCItems
      };
      
      return pages.map(p => p.id === tocPage.id ? updatedTOC : p);
    }
    return pages;
  };

  const handleAddPage = (type: Page['type']) => {
    const newId = `page-${Date.now()}`;
    let newPage: Page;

    switch (type) {
      case 'cover':
        newPage = {
          type: 'cover',
          id: newId,
          title: 'New Cover',
          subtitle: '',
          description: '',
        };
        break;

      case 'toc':
        newPage = {
          type: 'toc',
          id: newId,
          title: 'Table of Contents',
          items: [],
        };
        break;

      case 'content':
        newPage = {
          type: 'content',
          id: newId,
          title: 'New Page',
          pageNumber: currentHandbook.pages.filter(p => p.type === 'content' || p.type === 'reference').length + 1,
          content: {
            sections: [],
          },
        };
        break;

      case 'reference':
        newPage = {
          type: 'reference',
          id: newId,
          title: 'New Reference',
          pageNumber: currentHandbook.pages.filter(p => p.type === 'content' || p.type === 'reference').length + 1,
          content: {
            sections: [],
          },
        };
        break;
    }

    const newPages = [...currentHandbook.pages, newPage];
    const updatedPages = updateTOC(newPages);
    const updatedHandbook = { ...currentHandbook, pages: updatedPages };
    
    saveHandbook(updatedHandbook);
    setSelectedPageId(newId);
    setShowNewPageDialog(false);
  };

  const handleExport = () => {
    if (currentHandbook) {
      exportHandbook(currentHandbook);
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const text = await file.text();
        const success = await importHandbook(text);
        if (success) {
          alert('Handbook imported successfully!');
        } else {
          alert('Failed to import handbook. Please check the file format.');
        }
      } catch (error) {
        alert('Error reading file: ' + error);
      }
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleCreateHandbook = () => {
    const newHandbook: Handbook = {
      id: `handbook-${Date.now()}`,
      title: 'New Handbook',
      version: '1.0',
      created: new Date().toISOString(),
      updated: new Date().toISOString(),
      pages: [],
    };
    createHandbook(newHandbook);
    setShowHandbookManager(false);
  };

  const handleDuplicateHandbook = () => {
    if (currentHandbook) {
      const duplicatedHandbook: Handbook = {
        ...currentHandbook,
        id: `${currentHandbook.id}-copy-${Date.now()}`,
        title: `${currentHandbook.title} (Copy)`,
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
      };
      createHandbook(duplicatedHandbook);
    }
  };

  const handleSyncTOC = () => {
    if (currentHandbook && confirm('This will update the Table of Contents to match the existing pages. Continue?')) {
      const syncedHandbook = syncTOCWithPages(currentHandbook);
      saveHandbook(syncedHandbook);
      alert('TOC synchronized successfully!');
    }
  };

  const handleStartEditingHandbook = (handbook: Handbook) => {
    setEditingHandbookId(handbook.id);
    setEditingTitle(handbook.title);
  };

  const handleSaveHandbookTitle = () => {
    if (editingHandbookId && editingTitle.trim()) {
      const handbookToUpdate = handbooks.find(h => h.id === editingHandbookId);
      if (handbookToUpdate) {
        const updatedHandbook = {
          ...handbookToUpdate,
          title: editingTitle.trim(),
          updated: new Date().toISOString()
        };
        saveHandbook(updatedHandbook);
        
        // If this is the current handbook, update it too
        if (currentHandbook?.id === editingHandbookId) {
          setCurrentHandbook(updatedHandbook);
        }
      }
    }
    setEditingHandbookId(null);
    setEditingTitle('');
  };

  const handleCancelEditingHandbook = () => {
    setEditingHandbookId(null);
    setEditingTitle('');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-lg flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Book size={24} />
              ADMIN PANEL
            </h1>
            <p className="text-sm text-gray-300 mt-1">{currentHandbook.title}</p>
            
            {/* Handbook Management */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShowHandbookManager(true)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded text-sm font-bold"
              >
                MANAGE
              </button>
              <button
                onClick={handleExport}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm"
                title="Export Handbook"
              >
                <Download size={16} />
              </button>
              <button
                onClick={handleImportClick}
                className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded text-sm"
                title="Import Handbook"
              >
                <Upload size={16} />
              </button>
              <button
                onClick={handleDuplicateHandbook}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-2 rounded text-sm"
                title="Duplicate Handbook"
              >
                <Copy size={16} />
              </button>
              <button
                onClick={handleSyncTOC}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm"
                title="Sync TOC with Pages"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>

          {/* Pages List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Pages ({currentHandbook.pages.length})
              </h2>
              <button
                onClick={() => setShowNewPageDialog(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
              >
                <Plus size={16} />
                ADD PAGE
              </button>
            </div>

            <div className="space-y-1">
              {currentHandbook.pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => setSelectedPageId(page.id)}
                  className={`w-full text-left p-3 rounded flex items-center gap-3 transition-colors ${
                    selectedPageId === page.id
                      ? 'bg-blue-100 text-blue-900 border border-blue-300'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {page.type === 'cover' && <FileImage size={16} />}
                  {page.type === 'toc' && <List size={16} />}
                  {(page.type === 'content' || page.type === 'reference') && (
                    <FileText size={16} />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">
                      {page.type === 'cover' && (page as any).title}
                      {page.type === 'toc' && (page as any).title}
                      {(page.type === 'content' || page.type === 'reference') &&
                        (page as ContentPage).title}
                    </div>
                    <div className="text-xs opacity-60 capitalize">
                      {page.type}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 h-screen overflow-y-auto p-8">
          {selectedPage ? (
            <PageEditor
              key={selectedPage.id}
              page={selectedPage}
              onUpdate={handleUpdatePage}
              onDelete={handleDeletePage}
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <Book size={64} className="mx-auto mb-4 opacity-50" />
                <p className="text-xl">Select a page to edit</p>
                <p className="text-sm mt-2">or create a new page</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Page Dialog */}
      {showNewPageDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Add New Page</h2>
            <p className="text-gray-600 mb-6">Select the type of page to create:</p>

            <div className="space-y-2">
              <button
                onClick={() => handleAddPage('cover')}
                className="w-full text-left p-4 rounded border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center gap-3"
              >
                <FileImage size={20} />
                <div>
                  <div className="font-semibold">Cover Page</div>
                  <div className="text-sm text-gray-600">Title page for the handbook</div>
                </div>
              </button>

              <button
                onClick={() => handleAddPage('toc')}
                className="w-full text-left p-4 rounded border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center gap-3"
              >
                <List size={20} />
                <div>
                  <div className="font-semibold">Table of Contents</div>
                  <div className="text-sm text-gray-600">Navigation page listing all sections</div>
                </div>
              </button>

              <button
                onClick={() => handleAddPage('content')}
                className="w-full text-left p-4 rounded border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center gap-3"
              >
                <FileText size={20} />
                <div>
                  <div className="font-semibold">Content Page</div>
                  <div className="text-sm text-gray-600">Regular page with content sections</div>
                </div>
              </button>

              <button
                onClick={() => handleAddPage('reference')}
                className="w-full text-left p-4 rounded border border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center gap-3"
              >
                <FileText size={20} />
                <div>
                  <div className="font-semibote">Reference Page</div>
                  <div className="text-sm text-gray-600">Reference material or appendix</div>
                </div>
              </button>
            </div>

            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowNewPageDialog(false)}
                className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Handbook Manager Dialog */}
      {showHandbookManager && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Handbook Manager</h2>
              <button
                onClick={() => setShowHandbookManager(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="mb-4">
              <button
                onClick={handleCreateHandbook}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold flex items-center gap-2"
              >
                <Plus size={16} />
                Create New Handbook
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-800">All Handbooks:</h3>
              {handbooks.map((hb) => (
                <div
                  key={hb.id}
                  className={`p-4 border rounded flex justify-between items-center ${
                    currentHandbook?.id === hb.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    {editingHandbookId === hb.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm font-semibold"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveHandbookTitle();
                            if (e.key === 'Escape') handleCancelEditingHandbook();
                          }}
                        />
                        <button
                          onClick={handleSaveHandbookTitle}
                          className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-xs"
                          title="Save"
                        >
                          <Check size={12} />
                        </button>
                        <button
                          onClick={handleCancelEditingHandbook}
                          className="px-2 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded text-xs"
                          title="Cancel"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <div className="font-semibold">{hb.title}</div>
                    )}
                    <div className="text-sm text-gray-600">
                      Version {hb.version} • {hb.pages.length} pages
                    </div>
                    <div className="text-xs text-gray-500">
                      Updated: {new Date(hb.updated).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentHandbook(hb)}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                    >
                      Select
                    </button>
                    <button
                      onClick={() => handleStartEditingHandbook(hb)}
                      className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white rounded text-sm"
                      title="Rename"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={() => exportHandbook(hb)}
                      className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
                      title="Export"
                    >
                      <Download size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this handbook?')) {
                          deleteHandbook(hb.id);
                        }
                      }}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileImport}
        className="hidden"
      />
    </div>
  );
};