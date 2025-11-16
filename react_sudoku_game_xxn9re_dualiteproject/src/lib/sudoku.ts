import { BoardData } from '../types';

const GRID_SIZE = 9;

function isValidPlacement(board: number[][], row: number, col: number, num: number): boolean {
  for (let i = 0; i < GRID_SIZE; i++) {
    if (board[row][i] === num && i !== col) return false;
    if (board[i][col] === num && i !== row) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[startRow + i][startCol + j] === num && (startRow + i !== row || startCol + j !== col)) {
        return false;
      }
    }
  }
  return true;
}

function findEmpty(board: number[][]): [number, number] | null {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (board[r][c] === 0) {
        return [r, c];
      }
    }
  }
  return null;
}

function solve(board: number[][]): boolean {
  const find = findEmpty(board);
  if (!find) {
    return true;
  }
  const [row, col] = find;

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  numbers.sort(() => Math.random() - 0.5); // Shuffle for randomness

  for (const num of numbers) {
    if (isValidPlacement(board, row, col, num)) {
      board[row][col] = num;
      if (solve(board)) {
        return true;
      }
      board[row][col] = 0;
    }
  }
  return false;
}

export function generateSudoku(difficulty: 'Kolay' | 'Orta' | 'Zor'): { puzzle: BoardData, solution: number[][] } {
  const emptyBoard = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));
  solve(emptyBoard);
  const solution = JSON.parse(JSON.stringify(emptyBoard));

  let cellsToRemove = 0;
  switch (difficulty) {
    case "Kolay":
      cellsToRemove = 40;
      break;
    case "Orta":
      cellsToRemove = 50;
      break;
    case "Zor":
      cellsToRemove = 60;
      break;
  }

  const puzzleBoard = JSON.parse(JSON.stringify(solution));
  let removed = 0;
  while (removed < cellsToRemove) {
    const row = Math.floor(Math.random() * GRID_SIZE);
    const col = Math.floor(Math.random() * GRID_SIZE);
    if (puzzleBoard[row][col] !== 0) {
      puzzleBoard[row][col] = 0;
      removed++;
    }
  }

  const puzzle: BoardData = puzzleBoard.map((row: number[]) =>
    row.map((value: number) => ({
      value: value,
      isFixed: value !== 0,
      isError: false,
      notes: [],
    }))
  );

  return { puzzle, solution };
}
