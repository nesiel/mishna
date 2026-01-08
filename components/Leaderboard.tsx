import React, { useState } from 'react';
import { Student } from '../types';

interface LeaderboardProps {
  students: Student[];
  onAddScore: (studentId: string, amount: number) => void;
  onAddStudent: (name: string) => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ students, onAddScore, onAddStudent }) => {
  const [newStudentName, setNewStudentName] = useState('');
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStudentName.trim()) {
      onAddStudent(newStudentName.trim());
      setNewStudentName('');
    }
  };

  const sortedStudents = [...students].sort((a, b) => b.score - a.score);

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden flex flex-col h-full">
        <div className="bg-yellow-400 p-3 flex justify-between items-center cursor-pointer md:cursor-default" onClick={() => setIsOpen(!isOpen)}>
            <h3 className="font-bold text-blue-900 flex items-center gap-2">
                🏆 טבלת אלופים
            </h3>
            <span className="md:hidden text-blue-900 text-xl">{isOpen ? '▼' : '▲'}</span>
        </div>

        <div className={`${isOpen ? 'block' : 'hidden'} md:flex flex-col flex-grow p-4 transition-all duration-300`}>
            {/* Add Student Form */}
            <form onSubmit={handleAdd} className="mb-4 flex gap-2">
                <input 
                    type="text" 
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="הוסף תלמיד..."
                    className="flex-grow border rounded px-2 py-1 text-sm focus:outline-none focus:border-blue-500"
                />
                <button type="submit" className="bg-blue-600 text-white px-2 py-1 rounded text-lg font-bold hover:bg-blue-700">+</button>
            </form>

            {/* List */}
            <div className="flex-grow overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {sortedStudents.length === 0 && (
                    <div className="text-center text-gray-400 text-sm py-4">אין תלמידים ברשימה</div>
                )}
                {sortedStudents.map((student, index) => (
                    <div key={student.id} className="flex justify-between items-center p-2 bg-gray-50 rounded border border-gray-100 hover:border-blue-200 transition-colors">
                        <div className="flex items-center gap-2">
                            <span className={`font-bold text-sm w-5 h-5 flex items-center justify-center rounded-full ${index === 0 ? 'bg-yellow-200 text-yellow-800' : index === 1 ? 'bg-gray-300 text-gray-700' : index === 2 ? 'bg-orange-200 text-orange-800' : 'bg-transparent text-gray-500'}`}>
                                {index + 1}
                            </span>
                            <span className="font-medium text-gray-800 cursor-pointer hover:text-blue-600" onClick={() => onAddScore(student.id, 10)}>
                                {student.name}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-blue-600">{student.score}</span>
                            <button 
                                onClick={() => onAddScore(student.id, 5)}
                                title="הוסף 5 נקודות"
                                className="text-xs bg-green-100 text-green-700 px-1 rounded hover:bg-green-200"
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-4 text-[10px] text-gray-400 text-center border-t pt-2">
                לחץ על ה- + להוספת ניקוד מהירה
            </div>
        </div>
    </div>
  );
};

export default Leaderboard;
