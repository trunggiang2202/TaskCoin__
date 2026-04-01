import type { Task, Column, ColumnId } from '@/lib/types';

export const initialTasks: Task[] = [
  { 
    id: 'task-1', 
    columnId: 'todo', 
    title: 'Setup project structure', 
    description: 'Initialize Next.js app and install dependencies.', 
    points: 10,
    subtasks: [
        { id: 'subtask-1.1', title: 'Install Next.js', completed: true, subtasks: [] },
        { id: 'subtask-1.2', title: 'Install TailwindCSS', completed: true, subtasks: [] },
        { id: 'subtask-1.3', title: 'Install ShadCN UI', completed: false, subtasks: [] },
    ]
  },
  { id: 'task-2', columnId: 'todo', title: 'Design UI components', description: 'Create reusable components for Kanban board using ShadCN.', points: 20 },
  { id: 'task-3', columnId: 'todo', title: 'Brainstorm new feature ideas', description: 'Think about what to add next to make the app even better.', points: 15 },
  { 
    id: 'task-4', 
    columnId: 'in-progress', 
    title: 'Implement D&D functionality', 
    description: 'Add drag and drop for tasks between columns.', 
    points: 50,
    subtasks: [
        { id: 'subtask-4.1', title: 'Handle onDragStart', completed: true, subtasks: [] },
        { id: 'subtask-4.2', title: 'Handle onDrop', completed: false, subtasks: [] },
    ]
  },
  { id: 'task-5', columnId: 'in-progress', title: 'Develop login page', description: 'Build the UI for user authentication flow.', points: 30 },
  { id: 'task-6', columnId: 'completed', title: 'Define color palette', description: 'Choose colors for the app theme based on the proposal.', points: 5 },
  { id: 'task-7', columnId: 'completed', title: 'Research AI integration', description: 'Look into Genkit for motivational messages.', points: 25 },
];

export const initialColumns: Record<ColumnId, Column> = {
  'todo': {
    id: 'todo',
    title: 'To Do',
  },
  'in-progress': {
    id: 'in-progress',
    title: 'In Progress',
  },
  'completed': {
    id: 'completed',
    title: 'Completed',
  }
};
