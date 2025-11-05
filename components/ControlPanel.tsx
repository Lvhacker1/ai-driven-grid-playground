'use client';

import { GridProperties } from '@/types/grid';

interface ControlPanelProps {
  gridProps: GridProperties;
  updateGridProperty: <K extends keyof GridProperties>(
    key: K,
    value: GridProperties[K]
  ) => void;
}

export default function ControlPanel({
  gridProps,
  updateGridProperty,
}: ControlPanelProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 space-y-4 sm:space-y-6 min-w-0">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
        Grid Controls
      </h2>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Grid Template Columns
        </label>
        <input
          type="text"
          value={gridProps.templateColumns}
          onChange={(e) => updateGridProperty('templateColumns', e.target.value)}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="repeat(3, 1fr)"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400 break-words">
          Example: repeat(3, 1fr), 200px 1fr 2fr
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Grid Template Rows
        </label>
        <input
          type="text"
          value={gridProps.templateRows}
          onChange={(e) => updateGridProperty('templateRows', e.target.value)}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          placeholder="repeat(3, 100px)"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400 break-words">
          Example: repeat(3, 100px), 100px auto 200px
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Gap: {gridProps.gap}px
        </label>
        <input
          type="range"
          min="0"
          max="50"
          value={gridProps.gap}
          onChange={(e) => updateGridProperty('gap', Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Grid Auto Flow
        </label>
        <select
          value={gridProps.autoFlow}
          onChange={(e) => updateGridProperty('autoFlow', e.target.value as GridProperties['autoFlow'])}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="row">Row</option>
          <option value="column">Column</option>
          <option value="dense">Dense</option>
          <option value="row dense">Row Dense</option>
          <option value="column dense">Column Dense</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Justify Items
        </label>
        <select
          value={gridProps.justifyItems}
          onChange={(e) => updateGridProperty('justifyItems', e.target.value as GridProperties['justifyItems'])}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Align Items
        </label>
        <select
          value={gridProps.alignItems}
          onChange={(e) => updateGridProperty('alignItems', e.target.value as GridProperties['alignItems'])}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Justify Content
        </label>
        <select
          value={gridProps.justifyContent}
          onChange={(e) => updateGridProperty('justifyContent', e.target.value as GridProperties['justifyContent'])}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="space-between">Space Between</option>
          <option value="space-around">Space Around</option>
          <option value="space-evenly">Space Evenly</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Align Content
        </label>
        <select
          value={gridProps.alignContent}
          onChange={(e) => updateGridProperty('alignContent', e.target.value as GridProperties['alignContent'])}
          className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value="start">Start</option>
          <option value="center">Center</option>
          <option value="end">End</option>
          <option value="space-between">Space Between</option>
          <option value="space-around">Space Around</option>
          <option value="space-evenly">Space Evenly</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>

      <hr className="border-gray-200 dark:border-gray-700" />

      <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
        Grid Items
      </h3>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Number of Items: {gridProps.itemCount}
        </label>
        <input
          type="range"
          min="1"
          max="20"
          value={gridProps.itemCount}
          onChange={(e) => updateGridProperty('itemCount', Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Item Color
        </label>
        <div className="flex gap-2">
          <input
            type="color"
            value={gridProps.itemColor}
            onChange={(e) => updateGridProperty('itemColor', e.target.value)}
            className="h-9 sm:h-10 w-16 sm:w-20 rounded border border-gray-300 dark:border-gray-600 flex-shrink-0"
          />
          <input
            type="text"
            value={gridProps.itemColor}
            onChange={(e) => updateGridProperty('itemColor', e.target.value)}
            className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>
    </div>
  );
}
