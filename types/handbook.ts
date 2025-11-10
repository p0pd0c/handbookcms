// Core types for the Ranger Handbook application

export type StepNumber = string; // e.g., "1", "2", "1a", "1b", "2c"

export interface Step {
  number: StepNumber;
  title: string;
  content: string;
  icon?: string;
  substeps?: Step[];
}

export interface TableRow {
  [key: string]: string | number;
}

export interface Table {
  headers: string[];
  rows: TableRow[];
}

export interface ListItem {
  text: string;
  subitems?: string[];
}

export interface PhotoItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface PhotoLayout {
  type: 'single-with-sidebar' | 'single-full-width' | 'photo-grid';
  photos: PhotoItem[];
  title?: string;
  description?: string;
  sidebarText?: string; // For single-with-sidebar layout
}

export interface Section {
  type: 'text' | 'steps' | 'table' | 'list' | 'subsection' | 'photo-layout';
  title?: string;
  content?: string;
  steps?: Step[];
  table?: Table;
  items?: ListItem[];
  subsections?: Section[];
  photoLayout?: PhotoLayout;
}

export interface PageContent {
  sections: Section[];
}

export type PageType = 'cover' | 'toc' | 'content' | 'reference';

export interface CoverPage {
  type: 'cover';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  footer?: string;
  code?: string;
  publisher?: string;
  note?: string;
}

export interface TOCItem {
  id: string;
  title: string;
  page: number;
  level: number; // 0 = main section, 1 = subsection, etc.
}

export interface TOCPage {
  type: 'toc';
  id: string;
  title: string;
  items: TOCItem[];
  references?: string[];
  resources?: {
    title: string;
    web?: string;
    contact?: string;
  };
}

export interface ContentPage {
  type: 'content';
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  content: PageContent;
  pageNumber: number;
}

export interface ReferencePage {
  type: 'reference';
  id: string;
  title: string;
  content: PageContent;
  pageNumber: number;
}

export type Page = CoverPage | TOCPage | ContentPage | ReferencePage;

export interface Handbook {
  id: string;
  title: string;
  version: string;
  created: string;
  updated: string;
  pages: Page[];
}

// Admin Panel Types
export interface PageTemplate {
  type: PageType;
  name: string;
  description: string;
  defaultContent: Partial<Page>;
}

export interface EditorState {
  currentPageId: string | null;
  isEditing: boolean;
  isDirty: boolean;
}
