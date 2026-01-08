import React, { useState } from 'react';
import { getHebrewDate } from '../utils/dateUtils';

const Header: React.FC = () => {
  const hebrewDate = getHebrewDate();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
      // Fallback or just ignore if permission denied
      alert('העתק את הכתובת משורת הכתובת בדפדפן');
    });
  };

  return (
    <header className="bg-blue-900 text-white p-4 shadow-lg sticky top-0 z-50 border-b-4 border-yellow-500">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
            <div className="bg-white text-blue-900 p-2 rounded-full font-bold h-12 w-12 flex items-center justify-center text-xl border-2 border-yellow-500">
                ח/3
            </div>
            <div>
                <h1 className="text-2xl font-bold font-mishnah tracking-wide">אתר המשנה הכיתתי</h1>
                <p className="text-sm text-blue-200">לומדים פרקי אבות בשמחה</p>
            </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="flex items-center gap-4 text-sm md:text-base bg-blue-800 px-4 py-2 rounded-lg border border-blue-700">
              <span className="font-semibold">📅 {hebrewDate}</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline text-yellow-300 font-bold">"הוֵי מִתְאַבֵּק בַּעֲפַר רַגְלֵיהֶם"</span>
            </div>

            <button 
              onClick={handleShare}
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-2 px-4 rounded-lg shadow transition-all flex items-center gap-2 text-sm whitespace-nowrap"
              title="העתק קישור לאתר"
            >
              {copied ? (
                <>✅ הועתק!</>
              ) : (
                <>🔗 שתף אתר</>
              )}
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;