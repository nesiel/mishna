import React from 'react';
import { MishnahData } from '../types';

interface MishnahViewerProps {
  data: MishnahData | null;
  loading: boolean;
  onNext: () => void;
  onPrev: () => void;
}

const MishnahViewer: React.FC<MishnahViewerProps> = ({ data, loading, onNext, onPrev }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 flex flex-col h-full">
      {/* Navigation Header */}
      <div className="bg-blue-50 p-4 border-b border-gray-200 flex justify-between items-center">
        <button 
            onClick={onPrev}
            disabled={loading}
            className="px-4 py-2 bg-white border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 disabled:opacity-50 transition-colors"
        >
            ➜ הקודמת
        </button>
        <h2 className="text-xl font-bold text-blue-900">
            {loading ? "טוען..." : `פרק ${data?.chapter} | משנה ${data?.mishnah}`}
        </h2>
        <button 
            onClick={onNext}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
        >
            הבאה ⬅
        </button>
      </div>

      {/* Content Area */}
      <div className="p-6 md:p-8 flex-grow overflow-y-auto">
        {loading ? (
            <div className="flex flex-col gap-4 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-32 bg-gray-100 rounded mt-6"></div>
            </div>
        ) : data ? (
            <>
                {/* Mishnah Text */}
                <div className="text-center mb-8">
                    <div className="text-2xl md:text-3xl font-mishnah leading-relaxed text-gray-800 px-4 py-6 bg-[#fdfbf7] border-y-2 border-yellow-500/30">
                        {data.text}
                    </div>
                </div>

                {/* Biur / Explanation */}
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 relative">
                    <div className="absolute -top-3 right-6 bg-yellow-400 text-blue-900 text-xs font-bold px-3 py-1 rounded shadow">
                        ביאור למשנה
                    </div>
                    <p className="text-gray-700 leading-7 text-lg font-light mt-2">
                        {data.explanation}
                    </p>
                    <div className="mt-2 text-xs text-gray-400 text-left">מבוסס על מקורות המפרשים</div>
                </div>
            </>
        ) : (
            <div className="text-center text-gray-500 py-10">
                לא נמצא תוכן. נסה לטעון משנה אחרת.
            </div>
        )}
      </div>
    </div>
  );
};

export default MishnahViewer;
