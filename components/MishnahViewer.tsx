import React, { useState, useEffect } from 'react';
import { MishnahData } from '../types';

interface MishnahViewerProps {
  data: MishnahData | null;
  loading: boolean;
  onNext: () => void;
  onPrev: () => void;
  onJump: (chapter: number, mishnah: number) => void;
}

// Pirkei Avot Structure: Map Chapter Number -> Total Mishnayot count
const AVOT_STRUCTURE: Record<number, number> = {
  1: 18,
  2: 16,
  3: 18,
  4: 22,
  5: 23,
  6: 11
};

const MishnahViewer: React.FC<MishnahViewerProps> = ({ data, loading, onNext, onPrev, onJump }) => {
  const [isSelecting, setIsSelecting] = useState(false);
  const [selChapter, setSelChapter] = useState(1);
  const [selMishnah, setSelMishnah] = useState(1);

  // Sync state with current data when it loads
  useEffect(() => {
    if (data) {
        setSelChapter(data.chapter);
        setSelMishnah(data.mishnah);
    }
  }, [data]);

  const handleChapterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newChapter = parseInt(e.target.value);
    setSelChapter(newChapter);
    // Reset Mishnah to 1 if the current selection is out of bounds for the new chapter
    if (selMishnah > AVOT_STRUCTURE[newChapter]) {
        setSelMishnah(1);
    }
  };

  const handleGo = () => {
    onJump(selChapter, selMishnah);
    setIsSelecting(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 flex flex-col h-full">
      {/* Navigation Header */}
      <div className="bg-blue-50 p-4 border-b border-gray-200 flex justify-between items-center h-20">
        
        {!isSelecting ? (
            <>
                <button 
                    onClick={onPrev}
                    disabled={loading}
                    className="px-3 py-1 md:px-4 md:py-2 bg-white border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 disabled:opacity-50 transition-colors text-sm md:text-base whitespace-nowrap"
                >
                    ➜ הקודמת
                </button>

                <div className="flex flex-col items-center justify-center cursor-pointer group" onClick={() => setIsSelecting(true)} title="לחץ לבחירה מהירה">
                    <h2 className="text-lg md:text-xl font-bold text-blue-900 flex items-center gap-2 group-hover:text-blue-600 transition-colors">
                        {loading ? "טוען..." : `פרק ${data?.chapter} | משנה ${data?.mishnah}`}
                        <span className="text-xs bg-blue-200 text-blue-800 rounded-full px-2 py-0.5 hidden md:inline-block">▼</span>
                    </h2>
                    <span className="text-[10px] text-gray-400 md:hidden">לחץ לשינוי</span>
                </div>

                <button 
                    onClick={onNext}
                    disabled={loading}
                    className="px-3 py-1 md:px-4 md:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm text-sm md:text-base whitespace-nowrap"
                >
                    הבאה ⬅
                </button>
            </>
        ) : (
            <div className="flex items-center gap-2 w-full justify-center animate-fade-in">
                <div className="flex flex-col">
                    <label className="text-[10px] text-gray-500 font-bold">פרק</label>
                    <select 
                        value={selChapter} 
                        onChange={handleChapterChange}
                        className="border border-blue-300 rounded p-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {Object.keys(AVOT_STRUCTURE).map(ch => (
                            <option key={ch} value={ch}>{ch}</option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col">
                    <label className="text-[10px] text-gray-500 font-bold">משנה</label>
                    <select 
                        value={selMishnah} 
                        onChange={(e) => setSelMishnah(parseInt(e.target.value))}
                        className="border border-blue-300 rounded p-1 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {Array.from({ length: AVOT_STRUCTURE[selChapter] || 18 }, (_, i) => i + 1).map(m => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-1 mt-3">
                    <button 
                        onClick={handleGo}
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm font-bold shadow"
                    >
                        עבור
                    </button>
                    <button 
                        onClick={() => setIsSelecting(false)}
                        className="bg-gray-200 text-gray-600 px-3 py-1 rounded hover:bg-gray-300 text-sm"
                    >
                        ביטול
                    </button>
                </div>
            </div>
        )}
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