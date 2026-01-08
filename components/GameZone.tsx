import React, { useState } from 'react';
import { MishnahData, GameType } from '../types';
import Hangman from './Games/Hangman';
import WordScramble from './Games/WordScramble';

interface GameZoneProps {
  data: MishnahData | null;
}

const GameZone: React.FC<GameZoneProps> = ({ data }) => {
  const [activeGame, setActiveGame] = useState<GameType>(GameType.HANGMAN);

  if (!data) return null;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 h-full flex flex-col">
      <h3 className="text-lg font-bold text-center text-blue-900 mb-4 pb-2 border-b border-gray-100">
        🎮 משחקי משנה
      </h3>

      {/* Game Selector */}
      <div className="flex justify-center gap-2 mb-6">
        <button
            onClick={() => setActiveGame(GameType.HANGMAN)}
            className={`text-xs px-3 py-1 rounded-full border transition-all ${activeGame === GameType.HANGMAN ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
        >
            איש תלוי
        </button>
        <button
            onClick={() => setActiveGame(GameType.SCRAMBLE)}
            className={`text-xs px-3 py-1 rounded-full border transition-all ${activeGame === GameType.SCRAMBLE ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300'}`}
        >
            מבולבלות
        </button>
      </div>

      <div className="flex-grow flex items-center justify-center bg-gray-50 rounded-lg p-4 border border-gray-100">
        {activeGame === GameType.HANGMAN && <Hangman word={data.hangmanWord} />}
        {activeGame === GameType.SCRAMBLE && <WordScramble word={data.scrambleWord} />}
      </div>
      
      <div className="mt-4 text-center text-xs text-gray-400">
        פתור את המשחק כדי לתרגל מילים מהמשנה
      </div>
    </div>
  );
};

export default GameZone;
