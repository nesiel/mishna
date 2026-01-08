export interface Student {
  id: string;
  name: string;
  score: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface MishnahData {
  chapter: number;
  mishnah: number;
  text: string;
  explanation: string; // The "Biur"
  quiz: QuizQuestion;
  hangmanWord: string; // For the game
  scrambleWord: string; // For the game
}

export enum GameType {
  HANGMAN = 'HANGMAN',
  SCRAMBLE = 'SCRAMBLE',
  NONE = 'NONE'
}
