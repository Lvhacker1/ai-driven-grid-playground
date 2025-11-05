# CSS Grid Playground

A visual CSS Grid playground where you can experiment with CSS Grid properties and get generated code instantly.

## Features

- **Live Preview**: See your grid changes in real-time
- **Comprehensive Controls**: Adjust all important Grid properties:
  - Grid Template Columns & Rows
  - Gap (row and column spacing)
  - Grid Auto Flow
  - Justify/Align Items & Content
  - Number of items and color
  - Grid lines toggle
- **Code Generator**: Generates both vanilla CSS and Tailwind CSS code
- **Responsive Design**: Works on both desktop and mobile
- **Dark Mode**: Automatic dark mode support

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI components

## Project Structure

```
.
├── app/
│   ├── playground/      # Playground page
│   ├── page.tsx         # Landing page
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles
├── components/
│   ├── GridPreview.tsx     # Live grid preview
│   ├── ControlPanel.tsx    # Control panel
│   └── CodeGenerator.tsx   # Code generator
├── types/
│   └── grid.ts          # TypeScript types
└── utils/
    └── codeGenerator.ts # Code generation logic
```

## Usage

1. Navigate to `/playground`
2. Use the control panel to adjust grid properties
3. See the live preview update in real-time
4. Copy generated CSS or Tailwind code
5. Use the code in your project

## CSS Grid vs Flexbox

- **CSS Grid (2D)**: Handles both rows and columns simultaneously. Perfect for page layouts and complex interfaces.
- **Flexbox (1D)**: Handles either row or column. Good for components and simpler layouts.

## License

ISC
