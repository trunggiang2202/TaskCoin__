export type ColumnId = 'todo' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  columnId: ColumnId;
  title: string;
  description?: string;
  points: number;
}

export interface Column {
  id: ColumnId;
  title: string;
}
