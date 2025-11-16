import React from 'react';
import { twMerge } from 'tailwind-merge';
import { CellData, Position } from '../types';

interface CellProps {
  data: CellData;
  position: Position;
  isSelected: boolean;
  isHighlighted: boolean;
  onSelect: (position: Position) => void;
}

const Cell: React.FC<CellProps> = ({ data, position, isSelected, isHighlighted, onSelect }) => {
  const { value, isFixed, isError, notes } = data;
  const { row, col } = position;

  const baseClasses = "flex items-center justify-center w-full h-full cursor-pointer transition-colors duration-150 cell-input";

  const borderClasses = `
    border-border
    ${row % 3 === 2 && row !== 8 ? 'border-b-2' : 'border-b'}
    ${col % 3 === 2 && col !== 8 ? 'border-r-2' : 'border-r'}
    ${row === 0 ? 'border-t-2' : 'border-t'}
    ${col === 0 ? 'border-l-2' : 'border-l'}
    ${row === 8 ? 'border-b-2' : ''}
    ${col === 8 ? 'border-r-2' : ''}
  `;

  const stateClasses = twMerge(
    isFixed ? 'text-text-fixed' : 'text-text-user',
    isError ? '!text-error' : '',
    isSelected ? 'bg-secondary' : (isHighlighted ? 'bg-highlight' : 'bg-surface'),
    'hover:bg-highlight'
  );

  return (
    <div
      className={twMerge(baseClasses, borderClasses, stateClasses)}
      onClick={() => onSelect(position)}
      tabIndex={isFixed ? -1 : 0}
      onFocus={() => onSelect(position)}
    >
      {value !== 0 ? (
        <span className="text-2xl md:text-3xl font-bold">{value}</span>
      ) : (
        <div className="grid grid-cols-3 grid-rows-3 w-full h-full p-0.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <div key={n} className="text-[10px] md:text-xs flex items-center justify-center text-text-user opacity-75">
              {notes.includes(n) ? n : ''}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cell;
