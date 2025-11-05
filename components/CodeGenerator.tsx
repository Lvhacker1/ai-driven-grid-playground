'use client';

import { useState } from 'react';
import { GridProperties } from '@/types/grid';
import { generateCSS, generateTailwind } from '@/utils/codeGenerator';

interface CodeGeneratorProps {
  gridProps: GridProperties;
}

export default function CodeGenerator({ gridProps }: CodeGeneratorProps) {
  const [codeFormat, setCodeFormat] = useState<'css' | 'tailwind'>('css');
  const [copied, setCopied] = useState(false);

  const code = codeFormat === 'css' ? generateCSS(gridProps) : generateTailwind(gridProps);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 min-w-0">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-3 sm:gap-0">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
          Generated Code
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCodeFormat('css')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
              codeFormat === 'css'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            CSS
          </button>
          <button
            onClick={() => setCodeFormat('tailwind')}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
              codeFormat === 'tailwind'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Tailwind
          </button>
        </div>
      </div>

      <div className="relative min-w-0">
        <pre className="bg-gray-900 text-gray-100 p-3 sm:p-4 rounded-lg overflow-x-auto text-xs sm:text-sm max-h-[400px] overflow-y-auto max-w-full">
          <code className="break-all">{code}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 px-2 sm:px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm rounded-md transition-colors"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 sm:mt-4">
        {codeFormat === 'css'
          ? 'Copy this CSS to your stylesheet'
          : 'Use these Tailwind classes directly in your HTML/JSX'}
      </p>
    </div>
  );
}
