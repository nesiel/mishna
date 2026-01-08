import React, { useState, useEffect } from 'react';

interface ScrambleProps {
  word: string;
}

const WordScramble: React.FC<ScrambleProps> = ({ word }) => {
  const [scrambled, setScrambled] = useState('');
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'neutral' | 'success' | 'error'>('neutral');

  useEffect(() => {
    const shuffle = (str: string) => {
        const arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    };
    // Ensure scrambled is different from original unless word is 1 letter
    let s = shuffle(word);
    if (s === word && word.length > 1) s = shuffle(word); 
    setScrambled(s);
    setInput('');
    setFeedback('neutral');
  }, [word]);

  const checkWord = () => {
    if (input.trim() === word) {
        setFeedback('success');
    } else {
        setFeedback('error');
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="text-sm font-semibold text-gray-500">סידור אותיות</div>
      
      <div className="text-3xl font-bold text-blue-600 tracking-widest bg-blue-50 px-4 py-2 rounded-lg border-2 border-dashed border-blue-200">
        {scrambled}
      </div>

      <div className="flex gap-2 w-full max-w-[200px]">
        <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full border rounded p-1 text-center"
            placeholder="כתוב את המילה"
            disabled={feedback === 'success'}
        />
      </div>
      
      <button 
        onClick={checkWord}
        disabled={feedback === 'success' || !input}
        className="bg-yellow-500 text-white px-4 py-1 rounded shadow hover:bg-yellow-600 text-sm font-bold w-full max-w-[200px]"
      >
        בדוק
      </button>

      {feedback === 'success' && <div className="text-green-600 font-bold">מצוין!</div>}
      {feedback === 'error' && <div className="text-red-500 text-sm">נסה שוב</div>}
    </div>
  );
};

export default WordScramble;
