import React, { useState, useEffect, useCallback } from 'react';
import { BoardData, Difficulty, Position } from './types';
import { generateSudoku } from './lib/sudoku';
import Board from './components/Board';
import Header from './components/Header';
import Controls from './components/Controls';
import NumberPad from './components/NumberPad';
import { useTimer } from './hooks/useTimer';

const MAX_HISTORY = 30;

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('Kolay');
  const [board, setBoard] = useState<BoardData | null>(null);
  const [solution, setSolution] = useState<number[][] | null>(null);
  const [selectedCell, setSelectedCell] = useState<Position | null>(null);
  const [isGameRunning, setIsGameRunning] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [history, setHistory] = useState<BoardData[]>([]);
  const [isNoteMode, setIsNoteMode] = useState(false);
  const { time, resetTimer } = useTimer(isGameRunning);

  const pushHistory = useCallback((currentBoard: BoardData) => {
    setHistory(prev => {
      const newHistory = [...prev, currentBoard];
      if (newHistory.length > MAX_HISTORY) {
        return newHistory.slice(newHistory.length - MAX_HISTORY);
      }
      return newHistory;
    });
  }, []);

  const newGame = useCallback((diff: Difficulty) => {
    const { puzzle, solution: sol } = generateSudoku(diff);
    setDifficulty(diff);
    setBoard(puzzle);
    setSolution(sol);
    setSelectedCell(null);
    setIsSolved(false);
    setIsGameRunning(true);
    setHistory([]);
    setIsNoteMode(false);
    resetTimer();
  }, [resetTimer]);

  useEffect(() => {
    newGame('Kolay');
  }, [newGame]);
  
  const handleDifficultyChange = (diff: Difficulty) => {
    if (history.length > 0 && !isSolved) {
        if (window.confirm("Yeni bir oyun başlatmak istediğinize emin misiniz? Mevcut ilerlemeniz kaybolacak.")) {
            newGame(diff);
        }
    } else {
        newGame(diff);
    }
  }

  const handleCellSelect = (position: Position) => {
    if (isSolved) return;
    setSelectedCell(position);
  };

  const checkCompletion = useCallback((currentBoard: BoardData) => {
    if (!solution) return;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c].value === 0 || currentBoard[r][c].value !== solution[r][c]) {
          return;
        }
      }
    }
    setIsSolved(true);
    setIsGameRunning(false);
    alert(`Tebrikler! Sudoku'yu ${time} sürede çözdünüz!`);
  }, [solution, time]);

  const handleNumberInput = useCallback((num: number) => {
    if (!selectedCell || !board || isSolved) return;
    const { row, col } = selectedCell;
    const cell = board[row][col];
    if (cell.isFixed) return;

    pushHistory(board);
    const newBoard = JSON.parse(JSON.stringify(board));
    const newCell = newBoard[row][col];

    if (isNoteMode) {
      const noteIndex = newCell.notes.indexOf(num);
      if (noteIndex > -1) {
        newCell.notes.splice(noteIndex, 1);
      } else {
        newCell.notes.push(num);
        newCell.notes.sort((a:number, b:number) => a - b);
      }
    } else {
      newCell.value = newCell.value === num ? 0 : num;
      newCell.isError = false;
      newCell.notes = [];
    }
    
    setBoard(newBoard);
    if (!isNoteMode) {
      checkCompletion(newBoard);
    }
  }, [selectedCell, board, isSolved, checkCompletion, isNoteMode, pushHistory]);

  const handleErase = useCallback(() => {
    if (!selectedCell || !board || isSolved) return;
    const { row, col } = selectedCell;
    if (board[row][col].isFixed) return;

    pushHistory(board);
    const newBoard = JSON.parse(JSON.stringify(board));
    newBoard[row][col].value = 0;
    newBoard[row][col].isError = false;
    newBoard[row][col].notes = [];
    setBoard(newBoard);
  }, [selectedCell, board, isSolved, pushHistory]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isSolved) return;
    if (e.key >= '1' && e.key <= '9') {
      handleNumberInput(parseInt(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      handleErase();
    }
  }, [isSolved, handleNumberInput, handleErase]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleCheck = useCallback(() => {
    if (!board || !solution || isSolved) return;
    const newBoard = JSON.parse(JSON.stringify(board));
    let hasError = false;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = newBoard[r][c];
        if (!cell.isFixed && cell.value !== 0) {
          if (cell.value !== solution[r][c]) {
            cell.isError = true;
            hasError = true;
          } else {
            cell.isError = false;
          }
        }
      }
    }
    setBoard(newBoard);
    if (!hasError) {
        alert("Harika! Şu ana kadar hata yok.");
    }

    setTimeout(() => {
        const resetBoard = JSON.parse(JSON.stringify(newBoard));
        resetBoard.forEach((row: any) => row.forEach((cell: any) => cell.isError = false));
        setBoard(resetBoard);
    }, 2000);
  }, [board, solution, isSolved]);

  const handleSolve = useCallback(() => {
    if (!solution || !board) return;
    const solvedBoard: BoardData = solution.map((row, rIdx) =>
      row.map((val, cIdx) => ({
        ...board![rIdx][cIdx],
        value: val,
        isError: false,
        notes: [],
      }))
    );
    setBoard(solvedBoard);
    setSelectedCell(null);
    setIsSolved(true);
    setIsGameRunning(false);
  }, [solution, board]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setBoard(lastState);
    setHistory(history.slice(0, history.length - 1));
  }, [history]);

  const handleHint = useCallback(() => {
    if (!selectedCell || !board || !solution || isSolved) return;
    const { row, col } = selectedCell;
    if (board[row][col].isFixed || board[row][col].value === solution[row][col]) return;

    pushHistory(board);
    const newBoard = JSON.parse(JSON.stringify(board));
    newBoard[row][col].value = solution[row][col];
    newBoard[row][col].isError = false;
    newBoard[row][col].notes = [];
    setBoard(newBoard);
    checkCompletion(newBoard);
  }, [selectedCell, board, solution, isSolved, pushHistory, checkCompletion]);

  if (!board) {
    return <div className="h-screen flex items-center justify-center bg-background text-text">Yükleniyor...</div>;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-2 sm:p-4 font-sans bg-background">
      <h1 className="text-4xl sm:text-5xl font-bold text-text mb-4">Sudoku</h1>
      <div className="flex flex-col items-center w-full max-w-md">
        <Header 
          difficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          time={time}
        />
        <Board
          board={board}
          selectedCell={selectedCell}
          onCellSelect={handleCellSelect}
        />
        <Controls 
          onNewGame={() => newGame(difficulty)} 
          onCheck={handleCheck} 
          onSolve={handleSolve}
          onUndo={handleUndo}
          onHint={handleHint}
          onNoteToggle={() => setIsNoteMode(!isNoteMode)}
          isNoteMode={isNoteMode}
          canUndo={history.length > 0}
        />
        <NumberPad onNumberClick={handleNumberInput} onEraseClick={handleErase} disabled={!selectedCell || isSolved} />
      </div>
    </main>
  );
}

export default App;
