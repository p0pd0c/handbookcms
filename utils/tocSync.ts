'use client';

import { Handbook, Page, TOCPage, ContentPage } from '@/types/handbook';

/**
 * Synchronizes the TOC with actual pages in the handbook
 * Removes TOC entries that don't have corresponding pages
 * Adds TOC entries for pages that exist but aren't in the TOC
 */
export function syncTOCWithPages(handbook: Handbook): Handbook {
  const tocPage = handbook.pages.find(p => p.type === 'toc') as TOCPage;
  
  if (!tocPage) {
    return handbook; // No TOC to sync
  }

  // Get all content and reference pages
  const contentPages = handbook.pages.filter(p => 
    p.type === 'content' || p.type === 'reference'
  ) as ContentPage[];

  // Create TOC items only for pages that actually exist
  const validTOCItems = contentPages.map((page, index) => ({
    id: page.id,
    title: page.title,
    page: page.pageNumber || index + 1,
    level: 0
  }));

  // Update the TOC page
  const updatedTOC: TOCPage = {
    ...tocPage,
    items: validTOCItems
  };

  // Return handbook with updated TOC
  return {
    ...handbook,
    pages: handbook.pages.map(p => 
      p.id === tocPage.id ? updatedTOC : p
    )
  };
}

/**
 * Validates that all TOC entries have corresponding pages
 */
export function validateTOCLinks(handbook: Handbook): {
  valid: boolean;
  missingPages: string[];
  orphanedTOCItems: string[];
} {
  const tocPage = handbook.pages.find(p => p.type === 'toc') as TOCPage;
  
  if (!tocPage) {
    return { valid: true, missingPages: [], orphanedTOCItems: [] };
  }

  const pageIds = new Set(handbook.pages.map(p => p.id));
  const tocItemIds = new Set(tocPage.items.map(item => item.id));

  const missingPages = tocPage.items
    .filter(item => !pageIds.has(item.id))
    .map(item => item.id);

  const contentPages = handbook.pages.filter(p => 
    p.type === 'content' || p.type === 'reference'
  );
  
  const orphanedTOCItems = contentPages
    .filter(page => !tocItemIds.has(page.id))
    .map(page => page.id);

  return {
    valid: missingPages.length === 0 && orphanedTOCItems.length === 0,
    missingPages,
    orphanedTOCItems
  };
}