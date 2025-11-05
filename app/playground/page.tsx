'use client';

import { useState } from 'react';
import Link from 'next/link';
import { defaultGridProperties, GridProperties } from '@/types/grid';
import GridPreview from '@/components/GridPreview';
import ControlPanel from '@/components/ControlPanel';
import CodeGenerator from '@/components/CodeGenerator';

export default function Playground() {
  const [gridProps, setGridProps] = useState<GridProperties>(defaultGridProperties);

  const updateGridProperty = <K extends keyof GridProperties>(
    key: K,
    value: GridProperties[K]
  ) => {
    setGridProps((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center gap-2 sm:gap-4">
          <Link href="/" className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-blue-600 hover:text-blue-700 truncate min-w-0">
            <span className="hidden sm:inline">CSS </span>Grid Playground
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-shrink-0"
          >
            Back
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 min-w-0">
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 min-w-0">
            <GridPreview gridProps={gridProps} updateGridProperty={updateGridProperty} />
            <CodeGenerator gridProps={gridProps} />
          </div>

          <div className="min-w-0">
            <ControlPanel gridProps={gridProps} updateGridProperty={updateGridProperty} />
          </div>
        </div>
      </div>
    </div>
  );
}
