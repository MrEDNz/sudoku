import React from 'react';
import { Undo, Lightbulb, Pencil, Check, BrainCircuit, Gamepad2 } from 'lucide-react';

interface ControlsProps {
  onNewGame: () => void;
  onCheck: () => void;
  onSolve: () => void;
  onUndo: () => void;
  onHint: () => void;
  onNoteToggle: () => void;
  isNoteMode: boolean;
  canUndo: boolean;
}

const IconButton: React.FC<{ onClick: () => void; disabled?: boolean; isActive?: boolean; children: React.ReactNode; className?: string }> = ({ onClick, disabled, isActive, children, className }) => {
  const baseClass = "p-2 flex-1 flex flex-col items-center justify-center bg-surface text-text font-semibold rounded-lg shadow-md hover:bg-highlight active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-surface";
  const activeClass = isActive ? 'bg-secondary text-primary' : '';
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseClass} ${activeClass} ${className}`}>
      {children}
    </button>
  );
};

const Controls: React.FC<ControlsProps> = ({ onNewGame, onCheck, onSolve, onUndo, onHint, onNoteToggle, isNoteMode, canUndo }) => {
  return (
    <div className="w-full max-w-md flex flex-col gap-2 mt-4">
      <div className="grid grid-cols-3 gap-2">
        <IconButton onClick={onUndo} disabled={!canUndo}>
          <Undo size={20} />
          <span className="text-xs mt-1">Geri Al</span>
        </IconButton>
        <IconButton onClick={onNoteToggle} isActive={isNoteMode}>
          <Pencil size={20} />
          <span className="text-xs mt-1">Not</span>
        </IconButton>
        <IconButton onClick={onHint}>
          <Lightbulb size={20} />
          <span className="text-xs mt-1">İpucu</span>
        </IconButton>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <IconButton onClick={onNewGame}>
          <Gamepad2 size={20} />
          <span className="text-xs mt-1">Yeni Oyun</span>
        </IconButton>
        <IconButton onClick={onCheck}>
          <Check size={20} />
          <span className="text-xs mt-1">Kontrol Et</span>
        </IconButton>
        <IconButton onClick={onSolve}>
          <BrainCircuit size={20} />
          <span className="text-xs mt-1">Çöz</span>
        </IconButton>
      </div>
    </div>
  );
};

export default Controls;
