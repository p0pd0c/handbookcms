# Ranger Handbook App

A Next.js application for creating and managing digital tactical handbooks with an authentic military style.

## Features

- **Authentic Ranger Handbook Design**: Tan textured pages, binding holes, military typography
- **Design System Components**: Reusable components matching the handbook aesthetic
  - Full-width dark headers
  - Zebra-striped tables
  - Numbered step indicators (1, 2, 3, 1a, 1b, etc.)
  - Subsection headers with toned backgrounds
  - Bulleted lists with custom styling
- **Admin Panel**: Create and edit handbook pages with a visual interface
- **Multiple Page Types**:
  - Cover pages with badges and logos
  - Table of Contents with clickable navigation
  - Content pages with flexible sections
  - Reference pages for quick lookups
- **Responsive Navigation**: Page-by-page viewing with keyboard shortcuts

## Project Structure

```
ranger-handbook-app/
├── app/
│   ├── admin/
│   │   └── page.tsx          # Admin panel route
│   ├── globals.css            # Global styles with Ranger theme
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main handbook viewer
├── components/
│   ├── admin/
│   │   ├── AdminPanel.tsx     # Main admin interface
│   │   └── PageEditor.tsx     # Page editing component
│   ├── pages/
│   │   ├── CoverPage.tsx      # Cover page renderer
│   │   ├── TOCPage.tsx        # Table of contents renderer
│   │   ├── ContentPage.tsx    # Content page renderer
│   │   ├── PageRenderer.tsx   # Page type router
│   │   └── index.ts
│   ├── ui/
│   │   ├── BindingHoles.tsx   # Binding hole decorations
│   │   ├── PageContainer.tsx  # Page wrapper with texture
│   │   ├── StepIndicator.tsx  # Numbered step circles
│   │   ├── RangerHeader.tsx   # Header variants
│   │   ├── RangerTable.tsx    # Zebra-striped tables
│   │   ├── StepList.tsx       # Step-by-step instructions
│   │   ├── RangerList.tsx     # Bulleted lists
│   │   ├── ContentSection.tsx # Section renderer
│   │   └── index.ts
│   └── HandbookViewer.tsx     # Main viewer component
├── data/
│   └── sampleHandbook.ts      # Sample handbook data
├── types/
│   └── handbook.ts            # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.js         # Custom Ranger theme colors
├── postcss.config.js
├── next.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd ranger-handbook-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Viewing the Handbook

1. The main page displays the handbook in a page-by-page format
2. Use the **PREVIOUS** and **NEXT** buttons to navigate
3. Use **arrow keys** (← →) for keyboard navigation
4. Click on items in the Table of Contents to jump to specific pages

### Admin Panel

1. Click the **ADMIN** button in the top-right corner
2. From the admin panel, you can:
   - View all pages in the sidebar
   - Select a page to edit
   - Add new pages of different types
   - Edit page content and structure
   - Delete pages
   - Reorder sections within pages

### Creating New Pages

1. In the admin panel, click **ADD NEW PAGE**
2. Choose a page type:
   - **Cover Page**: Handbook cover with title, badge, and logo
   - **Table of Contents**: Navigation index
   - **Content Page**: Standard page with sections
   - **Reference Page**: Quick reference information
3. Configure the page details and add sections

### Adding Content Sections

Content pages support multiple section types:

- **Text**: Plain text with optional title
- **Steps**: Numbered procedures (1, 2, 3, 1a, 1b, etc.)
- **Table**: Data tables with zebra striping
- **List**: Bulleted lists with sub-items
- **Subsection**: Nested sections with headers

## Design System

### Colors

The app uses a custom color palette inspired by military handbooks:

- **Tan Textures**: `ranger-tan-*` (50-900)
- **Dark Grays**: `ranger-dark-*` (50-900)
- **Gold Accents**: `ranger-gold-*` (50-900)

### Typography

- **Font**: Courier New (military monospace)
- **Headers**: Bold, uppercase, tracking-wide
- **Body**: Small (text-xs), comfortable line-height

### Components

#### Headers

```tsx
<RangerHeader variant="full">FULL WIDTH HEADER</RangerHeader>
<RangerHeader variant="section">Section Title</RangerHeader>
<RangerHeader variant="subsection">Subsection Title</RangerHeader>
```

#### Step Indicators

```tsx
<StepIndicator number="1" />
<StepIndicator number="2a" size="sm" />
```

#### Tables

```tsx
<RangerTable data={{
  headers: ['Column 1', 'Column 2'],
  rows: [
    { 'Column 1': 'Data 1', 'Column 2': 'Data 2' }
  ]
}} />
```

## Customization

### Tailwind Theme

Edit `tailwind.config.js` to customize colors, fonts, and spacing:

```javascript
theme: {
  extend: {
    colors: {
      ranger: {
        tan: { /* your tan shades */ },
        dark: { /* your dark shades */ },
        gold: { /* your gold shades */ }
      }
    }
  }
}
```

### Global Styles

Modify `app/globals.css` for:
- Texture patterns
- Shadow effects
- Component styles

## Data Structure

Handbooks are defined using TypeScript interfaces:

```typescript
interface Handbook {
  id: string;
  title: string;
  version: string;
  pages: Page[];
}
```

See `types/handbook.ts` for complete type definitions.

## Future Enhancements

- [ ] Save/load handbooks from database
- [ ] Export to PDF
- [ ] Print-optimized views
- [ ] Search functionality
- [ ] Bookmarking
- [ ] User annotations
- [ ] Version history
- [ ] Multi-user collaboration
- [ ] Template library
- [ ] Advanced table editor
- [ ] Step editor with drag-and-drop
- [ ] Image upload support
- [ ] Dark mode toggle

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Contributing

This is a private project. If you have access and want to contribute:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Private - All rights reserved

## Authors

Built and maintained by [Your Names]

## Support

For questions or issues, contact the development team.
