import React from 'react';
import { Difficulty } from '../types';
import DifficultySelector from './DifficultySelector';

interface HeaderProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  time: string;
}

const Header: React.FC<HeaderProps> = ({ difficulty, onDifficultyChange, time }) => {
  return (
    <header className="w-full max-w-md mx-auto flex justify-between items-center p-2 mb-2">
      <DifficultySelector 
        difficulty={difficulty} 
        onDifficultyChange={onDifficultyChange}
      />
      <div className="flex items-center space-x-2 text-lg font-semibold text-text">
        <span>Süre:</span>
        <span>{time}</span>
      </div>
    </header>
  );
};

export default Header;
