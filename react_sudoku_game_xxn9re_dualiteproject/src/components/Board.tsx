import React from 'react';
import { BoardData, Position } from '../types';
import Cell from './Cell';

interface BoardProps {
  board: BoardData;
  selectedCell: Position | null;
  onCellSelect: (position: Position) => void;
}

const Board: React.FC<BoardProps> = ({ board, selectedCell, onCellSelect }) => {
  const isHighlighted = (row: number, col: number) => {
    if (!selectedCell) return false;
    if (selectedCell.row === row && selectedCell.col === col) return false; // Don't highlight the selected cell itself
    const { row: selRow, col: selCol } = selectedCell;
    const inBlock = Math.floor(row / 3) === Math.floor(selRow / 3) && Math.floor(col / 3) === Math.floor(selCol / 3);
    return row === selRow || col === selCol || inBlock;
  };

  return (
    <div className="grid grid-cols-9 w-full max-w-md aspect-square shadow-lg rounded-lg overflow-hidden bg-border">
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            data={cell}
            position={{ row: rowIndex, col: colIndex }}
            isSelected={selectedCell?.row === rowIndex && selectedCell?.col === colIndex}
            isHighlighted={isHighlighted(rowIndex, colIndex)}
            onSelect={onCellSelect}
          />
        ))
      )}
    </div>
  );
};

export default Board;
