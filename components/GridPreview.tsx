'use client';

import { GridProperties } from '@/types/grid';

interface GridPreviewProps {
  gridProps: GridProperties;
  updateGridProperty?: <K extends keyof GridProperties>(
    key: K,
    value: GridProperties[K]
  ) => void;
}

export default function GridPreview({ gridProps, updateGridProperty }: GridPreviewProps) {
  const containerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: gridProps.templateColumns,
    gridTemplateRows: gridProps.templateRows,
    gridAutoRows: '100px',
    gap: `${gridProps.gap}px`,
    gridAutoFlow: gridProps.autoFlow,
    justifyItems: gridProps.justifyItems,
    alignItems: gridProps.alignItems,
    justifyContent: gridProps.justifyContent,
    alignContent: gridProps.alignContent,
    padding: '12px',
    backgroundColor: gridProps.showGridLines ? '#f3f4f6' : '#ffffff',
    backgroundImage: gridProps.showGridLines
      ? 'linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)'
      : 'none',
    backgroundSize: '20px 20px',
    minHeight: '300px',
    maxHeight: '500px',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 min-w-0">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-3 sm:gap-0">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">Live Preview</h2>
        <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
          <input
            type="checkbox"
            checked={gridProps.showGridLines}
            onChange={(e) => {
              updateGridProperty?.('showGridLines', e.target.checked);
            }}
            className="rounded"
          />
          <span className="whitespace-nowrap">Show grid lines</span>
        </label>
      </div>

      <div
        style={containerStyle}
        className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-auto max-w-full"
      >
        {Array.from({ length: gridProps.itemCount }, (_, i) => (
          <div
            key={i}
            style={{
              backgroundColor: gridProps.itemColor,
              minHeight: '40px',
              minWidth: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '16px',
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
