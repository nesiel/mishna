import React, { useState, useEffect } from 'react';

interface HangmanProps {
  word: string;
}

const Hangman: React.FC<HangmanProps> = ({ word }) => {
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const maxMistakes = 6;
  
  // Normalize word (remove spaces just in case, though usually single word)
  const targetWord = word.trim();

  useEffect(() => {
    setGuessedLetters([]);
    setMistakes(0);
  }, [word]);

  const isLetterGuessed = (letter: string) => guessedLetters.includes(letter);
  const isWinner = targetWord.split('').every(char => isLetterGuessed(char));
  const isLoser = mistakes >= maxMistakes;

  const handleGuess = (letter: string) => {
    if (isWinner || isLoser || guessedLetters.includes(letter)) return;

    setGuessedLetters([...guessedLetters, letter]);
    if (!targetWord.includes(letter)) {
      setMistakes(prev => prev + 1);
    }
  };

  const alphabet = "אבגדהוזחטיכלמנסעפצקרשת".split('');

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="text-sm font-semibold text-gray-500">איש תלוי: מילה מהמשנה</div>
      
      {/* Drawing */}
      <div className="h-32 w-32 relative border-b-4 border-gray-800">
         {/* Simple CSS drawing for hangman stages */}
         <div className={`absolute bottom-0 left-1/2 w-1 h-32 bg-gray-800 -translate-x-1/2 ${mistakes > 0 ? 'block' : 'hidden'}`}></div>
         <div className={`absolute top-0 left-1/2 w-16 h-1 bg-gray-800 ${mistakes > 1 ? 'block' : 'hidden'}`}></div>
         <div className={`absolute top-0 right-8 h-4 w-1 bg-gray-800 ${mistakes > 2 ? 'block' : 'hidden'}`}></div>
         {/* Head */}
         <div className={`absolute top-4 right-6 w-5 h-5 rounded-full border-2 border-gray-800 ${mistakes > 3 ? 'block' : 'hidden'}`}></div>
         {/* Body */}
         <div className={`absolute top-9 right-8 w-1 h-8 bg-gray-800 ${mistakes > 4 ? 'block' : 'hidden'}`}></div>
         {/* Arms/Legs simplified */}
         <div className={`absolute top-10 right-8 w-6 h-1 bg-gray-800 -rotate-12 ${mistakes > 5 ? 'block' : 'hidden'}`}></div>
      </div>

      {/* Word Display */}
      <div className="flex gap-2 text-2xl font-bold font-mishnah flex-wrap justify-center">
        {targetWord.split('').map((char, idx) => (
          <span key={idx} className="border-b-2 border-gray-800 min-w-[20px] text-center">
            {isLetterGuessed(char) || isLoser ? char : "_"}
          </span>
        ))}
      </div>

      {/* Keyboard */}
      <div className="flex flex-wrap gap-1 justify-center max-w-[260px]">
        {alphabet.map(letter => {
            const isCorrect = targetWord.includes(letter);
            const isGuessed = guessedLetters.includes(letter);
            let btnClass = "w-7 h-7 text-sm rounded transition-colors ";
            if (isGuessed) {
                btnClass += isCorrect ? "bg-green-500 text-white" : "bg-gray-300 text-gray-500";
            } else {
                btnClass += "bg-blue-100 hover:bg-blue-200 text-blue-900";
            }

            return (
                <button 
                    key={letter}
                    onClick={() => handleGuess(letter)}
                    disabled={isGuessed || isWinner || isLoser}
                    className={btnClass}
                >
                    {letter}
                </button>
            )
        })}
      </div>

      {isWinner && <div className="text-green-600 font-bold animate-bounce">כל הכבוד! הצלחת!</div>}
      {isLoser && <div className="text-red-500 font-bold">המשחק נגמר. המילה הייתה: {targetWord}</div>}
    </div>
  );
};

export default Hangman;
