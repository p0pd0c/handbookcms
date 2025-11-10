# Ranger Handbook App - Project Structure

## Quick Start Guide

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   - Handbook Viewer: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin

---

## File Structure Overview

```
ranger-handbook-app/
│
├── 📁 app/                          # Next.js App Router
│   ├── 📁 admin/                   
│   │   └── page.tsx                 # Admin Panel Route (/admin)
│   ├── layout.tsx                   # Root Layout (wraps all pages)
│   ├── page.tsx                     # Home Page (handbook viewer)
│   └── globals.css                  # Global Styles + Ranger Theme
│
├── 📁 components/                   # React Components
│   │
│   ├── 📁 ui/                       # Design System Components
│   │   ├── BindingHoles.tsx         # • Decorative binding holes
│   │   ├── PageContainer.tsx        # • Page wrapper with tan texture
│   │   ├── StepIndicator.tsx        # • Circular step numbers (1, 2, 1a)
│   │   ├── RangerHeader.tsx         # • Full/Section/Subsection headers
│   │   ├── RangerTable.tsx          # • Zebra-striped tables
│   │   ├── StepList.tsx             # • Step-by-step procedures
│   │   ├── RangerList.tsx           # • Bulleted lists
│   │   ├── ContentSection.tsx       # • Section type renderer
│   │   └── index.ts                 # • Barrel export
│   │
│   ├── 📁 pages/                    # Page Type Components
│   │   ├── CoverPage.tsx            # • Cover page with badge
│   │   ├── TOCPage.tsx              # • Table of contents (clickable)
│   │   ├── ContentPage.tsx          # • Standard content page
│   │   ├── PageRenderer.tsx         # • Routes to correct page type
│   │   └── index.ts                 # • Barrel export
│   │
│   ├── 📁 admin/                    # Admin Panel Components
│   │   ├── AdminPanel.tsx           # • Main admin interface
│   │   └── PageEditor.tsx           # • Page editing component
│   │
│   └── HandbookViewer.tsx           # Main viewer with navigation
│
├── 📁 types/                        # TypeScript Definitions
│   └── handbook.ts                  # All type interfaces
│
├── 📁 data/                         # Sample Data
│   └── sampleHandbook.ts            # Example handbook content
│
├── 📄 package.json                  # Dependencies
├── 📄 tsconfig.json                 # TypeScript config
├── 📄 tailwind.config.js            # Tailwind + Ranger theme
├── 📄 postcss.config.js             # PostCSS config
├── 📄 next.config.js                # Next.js config
├── 📄 .gitignore                    # Git ignore rules
└── 📄 README.md                     # Documentation

```

---

## Component Hierarchy

```
App
├── Layout (globals.css)
│
├── Home Page (/)
│   └── HandbookViewer
│       ├── Navigation Controls
│       └── PageRenderer
│           ├── CoverPage
│           ├── TOCPage
│           └── ContentPage
│               ├── RangerHeader
│               └── ContentSection
│                   ├── StepList
│                   │   └── StepIndicator
│                   ├── RangerTable
│                   ├── RangerList
│                   └── Text
│
└── Admin Page (/admin)
    └── AdminPanel
        ├── Page List Sidebar
        └── PageEditor
            └── SectionEditor

```

---

## Data Flow

```
sampleHandbook.ts (data)
        ↓
HandbookViewer (state)
        ↓
PageRenderer (routing)
        ↓
Specific Page Component
        ↓
UI Components (rendering)
```

---

## Key Design Patterns

### 1. **Component Composition**
   - Small, reusable UI components
   - Composed into page-specific components
   - Page components composed into viewer

### 2. **Type Safety**
   - All data structures defined in `types/handbook.ts`
   - Props typed for every component
   - Type-safe data flow

### 3. **Separation of Concerns**
   - **UI Components**: Pure presentation
   - **Page Components**: Page-specific logic
   - **Admin Components**: Editing logic
   - **Data**: Separate from components

### 4. **Design System**
   - Consistent styling via Tailwind classes
   - Custom Ranger theme colors
   - Reusable component patterns

---

## Routing Structure

```
/                    → Main handbook viewer
/admin               → Admin panel for editing
```

Next.js automatically creates routes based on the `app/` folder structure:
- `app/page.tsx` → `/`
- `app/admin/page.tsx` → `/admin`

---

## Styling Architecture

```
tailwind.config.js           # Theme definitions
        ↓
app/globals.css              # Global utilities
        ↓
Component Classes            # Applied in JSX
```

### Custom CSS Classes

- `.page-tan-texture` - Tan gradient background
- `.binding-hole` - Circular binding hole
- `.page-container` - Full page wrapper
- `.ranger-title` - Full-width dark header
- `.ranger-section-title` - Section header
- `.ranger-subsection-title` - Subsection header
- `.step-indicator` - Circular step number
- `.ranger-table` - Styled table
- `.toc-item` - Table of contents item

---

## Admin Panel Features

### Page Management
- ✅ Add new pages
- ✅ Edit existing pages
- ✅ Delete pages
- ✅ View page list

### Section Management
- ✅ Add sections
- ✅ Edit section content
- ✅ Delete sections
- ✅ Reorder sections
- ✅ Change section types

### Section Types
1. **Text** - Plain text content
2. **Steps** - Numbered procedures
3. **Table** - Data tables
4. **List** - Bulleted lists
5. **Subsection** - Nested sections

---

## Next Steps for Development

1. **Backend Integration**
   - Connect to database
   - Save/load handbooks
   - User authentication

2. **Enhanced Editors**
   - Rich text editing
   - Step editor with substeps
   - Table builder
   - List editor

3. **Export Features**
   - PDF export
   - Print styling
   - Share functionality

4. **Search & Navigation**
   - Full-text search
   - Bookmarks
   - Jump to page number

---

## Tips for Extending

### Adding a New Section Type

1. Add type to `types/handbook.ts`
2. Create renderer in `ContentSection.tsx`
3. Add editor in `PageEditor.tsx`
4. Create UI component if needed

### Adding a New Page Type

1. Add type to `types/handbook.ts`
2. Create component in `components/pages/`
3. Add route in `PageRenderer.tsx`
4. Add to admin panel templates

### Customizing Theme

Edit `tailwind.config.js` colors:
```javascript
colors: {
  ranger: {
    tan: { /* your colors */ },
    dark: { /* your colors */ },
    gold: { /* your colors */ }
  }
}
```

---

## Common Tasks

### View Handbook
```
npm run dev
→ Open http://localhost:3000
```

### Edit Content
```
npm run dev
→ Open http://localhost:3000/admin
→ Select page from sidebar
→ Edit and save
```

### Add New Page
```
Admin Panel → ADD NEW PAGE
→ Choose page type
→ Configure and save
```

### Build for Production
```bash
npm run build
npm start
```

---

**Built with Next.js 14, React 18, TypeScript, and Tailwind CSS**
