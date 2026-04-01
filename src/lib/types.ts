export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  subtasks: Subtask[];
}

export type ColumnId = 'in-progress' | 'completed';

export interface Task {
  id: string;
  columnId: ColumnId;
  title: string;
  points: number;
  subtasks?: Subtask[];
  isRecurring?: boolean;
  completedAt?: string;
}

export interface Column {
  id: ColumnId;
  title: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  productUrl: string;
  purchased: boolean;
}
