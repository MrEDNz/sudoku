export type Difficulty = "Kolay" | "Orta" | "Zor";

export interface CellData {
  value: number;
  isFixed: boolean;
  isError: boolean;
  notes: number[];
}

export type BoardData = CellData[][];

export interface Position {
  row: number;
  col: number;
}
