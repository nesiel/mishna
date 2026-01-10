import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MishnahViewer from './components/MishnahViewer';
import QuizArea from './components/QuizArea';
import GameZone from './components/GameZone';
import Leaderboard from './components/Leaderboard';
import { fetchMishnahContent } from './services/geminiService';
import { MishnahData, Student } from './types';

const App: React.FC = () => {
  // Navigation State
  const [chapter, setChapter] = useState(1);
  const [mishnah, setMishnah] = useState(1);
  
  // Content State
  const [mishnahData, setMishnahData] = useState<MishnahData | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Students State
  const [students, setStudents] = useState<Student[]>([]);
  
  // UI State - Score Selection (who answered correctly)
  const [showScoreModal, setShowScoreModal] = useState(false);

  // Load content when navigation changes
  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      const data = await fetchMishnahContent(chapter, mishnah);
      setMishnahData(data);
      setLoading(false);
    };
    loadContent();
  }, [chapter, mishnah]);

  const handleNext = () => {
    // Logic: increment Mishnah. If not found (handled by API returning error/null), we might stay or user manually changes.
    // For simplicity: Simple increment. Real Pirkei Avot has varying mishnayot per chapter.
    // We will just let user increment. If content is "Mishnah not found", they can go back.
    setMishnah(prev => prev + 1);
  };

  const handlePrev = () => {
    if (mishnah > 1) {
      setMishnah(prev => prev - 1);
    } else if (chapter > 1) {
      setChapter(prev => prev - 1);
      setMishnah(1); // Reset to start of prev chapter (though ideally should be end)
    }
  };

  const handleJump = (newChapter: number, newMishnah: number) => {
    setChapter(newChapter);
    setMishnah(newMishnah);
  };

  // Student Management
  const addStudent = (name: string) => {
    const newStudent: Student = {
      id: Date.now().toString(),
      name,
      score: 0
    };
    setStudents([...students, newStudent]);
  };

  const addScore = (studentId: string, amount: number) => {
    setStudents(students.map(s => 
      s.id === studentId ? { ...s, score: s.score + amount } : s
    ));
    setShowScoreModal(false);
  };

  const handleCorrectQuizAnswer = () => {
    // Open modal to select who answered
    setShowScoreModal(true);
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col">
      <Header />

      <main className="container mx-auto p-4 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* RIGHT SIDEBAR - LEADERBOARD (Desktop: col-span-3) */}
        <div className="lg:col-span-3 order-3 lg:order-1 h-fit lg:h-[calc(100vh-140px)] sticky top-24">
            <Leaderboard 
                students={students} 
                onAddScore={addScore} 
                onAddStudent={addStudent} 
            />
        </div>

        {/* CENTER - MISHNAH & QUIZ (Desktop: col-span-6) */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
            <MishnahViewer 
                data={mishnahData} 
                loading={loading}
                onNext={handleNext}
                onPrev={handlePrev}
                onJump={handleJump}
            />
            
            <QuizArea 
                quizData={mishnahData?.quiz}
                onCorrectAnswer={handleCorrectQuizAnswer}
                loading={loading}
            />
        </div>

        {/* LEFT SIDEBAR - GAMES (Desktop: col-span-3) */}
        <div className="lg:col-span-3 order-2 lg:order-3 h-fit lg:h-[calc(100vh-140px)] sticky top-24">
            <GameZone data={mishnahData} />
        </div>

      </main>

      {/* Modal for awarding points after quiz */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl animate-fade-in">
                <h3 className="text-xl font-bold text-center mb-4 text-blue-900">כל הכבוד! מי ענה נכון?</h3>
                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                    {students.map(s => (
                        <button 
                            key={s.id}
                            onClick={() => addScore(s.id, 20)}
                            className="p-3 bg-gray-100 hover:bg-green-100 border hover:border-green-400 rounded transition-colors text-right"
                        >
                            {s.name}
                        </button>
                    ))}
                </div>
                <button 
                    onClick={() => setShowScoreModal(false)}
                    className="mt-4 w-full py-2 text-gray-500 hover:bg-gray-100 rounded"
                >
                    ביטול (אף אחד)
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;