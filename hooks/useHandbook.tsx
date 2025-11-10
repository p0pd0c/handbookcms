'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Handbook } from '@/types/handbook';
import { sampleHandbook } from '@/data/sampleHandbook';

interface HandbookContextType {
  handbooks: Handbook[];
  currentHandbook: Handbook | null;
  setCurrentHandbook: (handbook: Handbook | null) => void;
  saveHandbook: (handbook: Handbook) => void;
  createHandbook: (handbook: Handbook) => void;
  deleteHandbook: (id: string) => void;
  exportHandbook: (handbook: Handbook) => void;
  importHandbook: (jsonData: string) => Promise<boolean>;
  isLoading: boolean;
}

const HandbookContext = createContext<HandbookContextType | null>(null);

export const useHandbook = () => {
  const context = useContext(HandbookContext);
  if (!context) {
    throw new Error('useHandbook must be used within a HandbookProvider');
  }
  return context;
};

interface HandbookProviderProps {
  children: ReactNode;
}

export const HandbookProvider: React.FC<HandbookProviderProps> = ({ children }) => {
  const [handbooks, setHandbooks] = useState<Handbook[]>([]);
  const [currentHandbook, setCurrentHandbook] = useState<Handbook | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load handbooks from localStorage on mount
  useEffect(() => {
    const savedHandbooks = localStorage.getItem('ranger-handbooks');
    if (savedHandbooks) {
      try {
        const parsed = JSON.parse(savedHandbooks);
        setHandbooks(parsed);
        // Set the first handbook as current if none selected
        if (parsed.length > 0 && !currentHandbook) {
          setCurrentHandbook(parsed[0]);
        }
      } catch (error) {
        console.error('Failed to load handbooks from localStorage:', error);
        // Fallback to sample data
        setHandbooks([sampleHandbook]);
        setCurrentHandbook(sampleHandbook);
      }
    } else {
      // No saved data, use sample handbook
      setHandbooks([sampleHandbook]);
      setCurrentHandbook(sampleHandbook);
    }
    setIsLoading(false);
  }, []);

  // Save handbooks to localStorage whenever handbooks change
  useEffect(() => {
    if (!isLoading && handbooks.length > 0) {
      localStorage.setItem('ranger-handbooks', JSON.stringify(handbooks));
    }
  }, [handbooks, isLoading]);

  const saveHandbook = (handbook: Handbook) => {
    const updatedHandbooks = handbooks.map(h => 
      h.id === handbook.id ? { ...handbook, updated: new Date().toISOString() } : h
    );
    setHandbooks(updatedHandbooks);
    
    // Update current handbook if it's the one being saved
    if (currentHandbook && currentHandbook.id === handbook.id) {
      const updatedHandbook = { ...handbook, updated: new Date().toISOString() };
      setCurrentHandbook(updatedHandbook);
    }
  };

  const createHandbook = (handbook: Handbook) => {
    const newHandbook = {
      ...handbook,
      created: new Date().toISOString(),
      updated: new Date().toISOString(),
    };
    setHandbooks(prev => [...prev, newHandbook]);
    setCurrentHandbook(newHandbook);
  };

  const deleteHandbook = (id: string) => {
    const updatedHandbooks = handbooks.filter(h => h.id !== id);
    setHandbooks(updatedHandbooks);
    
    // If the deleted handbook was current, switch to another one
    if (currentHandbook && currentHandbook.id === id) {
      setCurrentHandbook(updatedHandbooks.length > 0 ? updatedHandbooks[0] : null);
    }
  };

  const exportHandbook = (handbook: Handbook) => {
    const dataStr = JSON.stringify(handbook, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${handbook.id}-${handbook.version}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importHandbook = async (jsonData: string): Promise<boolean> => {
    try {
      const handbook: Handbook = JSON.parse(jsonData);
      
      // Validate the handbook structure
      if (!handbook.id || !handbook.title || !handbook.pages) {
        throw new Error('Invalid handbook structure');
      }

      // Check if handbook with same ID already exists
      const existingIndex = handbooks.findIndex(h => h.id === handbook.id);
      
      if (existingIndex >= 0) {
        // Update existing handbook
        const updatedHandbooks = [...handbooks];
        updatedHandbooks[existingIndex] = {
          ...handbook,
          updated: new Date().toISOString(),
        };
        setHandbooks(updatedHandbooks);
      } else {
        // Add new handbook
        createHandbook(handbook);
      }
      
      return true;
    } catch (error) {
      console.error('Failed to import handbook:', error);
      return false;
    }
  };

  const value = {
    handbooks,
    currentHandbook,
    setCurrentHandbook,
    saveHandbook,
    createHandbook,
    deleteHandbook,
    exportHandbook,
    importHandbook,
    isLoading,
  };

  return (
    <HandbookContext.Provider value={value}>
      {children}
    </HandbookContext.Provider>
  );
};