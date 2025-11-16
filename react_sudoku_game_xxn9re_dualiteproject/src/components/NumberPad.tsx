import React from 'react';
import { Eraser } from 'lucide-react';

interface NumberPadProps {
  onNumberClick: (num: number) => void;
  onEraseClick: () => void;
  disabled: boolean;
}

const NumberPad: React.FC<NumberPadProps> = ({ onNumberClick, onEraseClick, disabled }) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const buttonClasses = `
    flex items-center justify-center h-12 md:h-14 bg-surface 
    text-text-user text-2xl font-semibold rounded-lg shadow-md 
    hover:bg-highlight active:scale-95 transition-all duration-150
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-surface
  `;

  return (
    <div className="w-full max-w-md grid grid-cols-5 gap-2 mt-4">
      {numbers.map((num) => (
        <button
          key={num}
          onClick={() => onNumberClick(num)}
          disabled={disabled}
          className={buttonClasses}
        >
          {num}
        </button>
      ))}
      <button
        onClick={onEraseClick}
        disabled={disabled}
        className={`${buttonClasses} col-span-1`}
      >
        <Eraser size={24} />
      </button>
    </div>
  );
};

export default NumberPad;
