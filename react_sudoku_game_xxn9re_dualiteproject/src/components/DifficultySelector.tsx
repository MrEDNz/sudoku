import React from 'react';
import { Difficulty } from '../types';

interface DifficultySelectorProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

const difficulties: Difficulty[] = ["Kolay", "Orta", "Zor"];

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ difficulty, onDifficultyChange, disabled }) => {
  return (
    <div className="flex items-center space-x-1 rounded-lg bg-surface shadow-inner p-1">
      {difficulties.map((d) => (
        <button
          key={d}
          onClick={() => onDifficultyChange(d)}
          disabled={disabled}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-200 ${
            difficulty === d
              ? 'bg-primary text-white shadow'
              : 'text-text hover:bg-highlight'
          } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
        >
          {d}
        </button>
      ))}
    </div>
  );
};

export default DifficultySelector;
