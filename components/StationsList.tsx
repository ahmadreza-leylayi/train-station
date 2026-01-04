'use client';

import type { Station } from '@/types/station';

interface StationsListProps {
  stations: Station[];
  selectedStationId: number | null;
  onStationClick: (station: Station) => void;
}

export default function StationsList({ stations, selectedStationId, onStationClick }: StationsListProps) {
  if (stations.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
          <svg className="w-8 h-8 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">
          No stations found
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
          Try selecting a different city
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 dark:divide-slate-800 overflow-y-auto max-h-[600px]">
      {stations.map((station, index) => (
        <li
          key={station.id}
          onClick={() => onStationClick(station)}
          className={`group relative px-6 py-4 cursor-pointer transition-all duration-200 ${
            selectedStationId === station.id
              ? 'bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/30 dark:to-blue-800/20 border-l-4 border-blue-500 shadow-sm'
              : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 border-l-4 border-transparent'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
              selectedStationId === station.id
                ? 'bg-blue-500 shadow-md'
                : 'bg-slate-200 dark:bg-slate-700 group-hover:bg-slate-300 dark:group-hover:bg-slate-600'
            }`}>
              <svg className={`w-5 h-5 ${
                selectedStationId === station.id
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className={`font-bold text-base mb-1 transition-colors ${
                selectedStationId === station.id
                  ? 'text-blue-900 dark:text-blue-100'
                  : 'text-slate-900 dark:text-slate-100 group-hover:text-slate-700 dark:group-hover:text-slate-200'
              }`}>
                {station.name}
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500 dark:text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className={`text-sm font-medium ${
                  selectedStationId === station.id
                    ? 'text-blue-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}>
                  {station.city}
                </span>
              </div>
            </div>
            {selectedStationId === station.id && (
              <div className="flex-shrink-0">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

