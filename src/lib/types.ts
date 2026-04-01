export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  subtasks: Subtask[];
}

export type ColumnId = 'todo' | 'in-progress' | 'completed';

export interface Task {
  id: string;
  columnId: ColumnId;
  title: string;
  description?: string;
  points: number;
  subtasks?: Subtask[];
}

export interface Column {
  id: ColumnId;
  title: string;
}
