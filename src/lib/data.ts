import type { Task, Column, ColumnId, ShopItem } from '@/lib/types';

export const initialTasks: Task[] = [
  { 
    id: 'task-1', 
    columnId: 'in-progress', 
    title: 'Setup project structure', 
    points: 10,
    subtasks: [
        { id: 'subtask-1.1', title: 'Install Next.js', completed: true, subtasks: [] },
        { id: 'subtask-1.2', title: 'Install TailwindCSS', completed: true, subtasks: [] },
        { id: 'subtask-1.3', title: 'Install ShadCN UI', completed: false, subtasks: [] },
    ]
  },
  { id: 'task-2', columnId: 'in-progress', title: 'Design UI components', points: 20 },
  { id: 'task-3', columnId: 'in-progress', title: 'Brainstorm new feature ideas', points: 10 },
  { 
    id: 'task-4', 
    columnId: 'in-progress', 
    title: 'Implement D&D functionality', 
    points: 20,
    subtasks: [
        { id: 'subtask-4.1', title: 'Handle onDragStart', completed: true, subtasks: [] },
        { id: 'subtask-4.2', title: 'Handle onDrop', completed: false, subtasks: [] },
    ]
  },
  { id: 'task-5', columnId: 'in-progress', title: 'Develop login page', points: 20, isRecurring: true },
  { id: 'task-6', columnId: 'completed', title: 'Define color palette', points: 5 },
  { id: 'task-7', columnId: 'completed', title: 'Research AI integration', points: 20 },
];

export const initialColumns: Record<ColumnId, Column> = {
  'in-progress': {
    id: 'in-progress',
    title: 'In Progress',
  },
  'completed': {
    id: 'completed',
    title: 'Completed',
  }
};

export const initialShopItems: ShopItem[] = [
  {
    id: 'shop-item-1',
    name: 'New Cool Keyboard',
    price: 500,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=2065&auto=format&fit=crop',
    productUrl: 'https://example.com/keyboard',
    purchased: false,
  },
  {
    id: 'shop-item-2',
    name: 'Ergonomic Mouse',
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1615663249873-42add643a758?q=80&w=2070&auto=format&fit=crop',
    productUrl: 'https://example.com/mouse',
    purchased: true,
  },
];
