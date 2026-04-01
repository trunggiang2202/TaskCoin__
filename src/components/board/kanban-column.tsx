'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { KanbanTask } from './kanban-task';
import type { Task, Column, ColumnId } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { AddTaskDialog } from './add-task-dialog';

interface KanbanColumnProps {
  column: Column;
  tasks: Task[];
  onDrop: (e: React.DragEvent<HTMLDivElement>, columnId: ColumnId) => void;
  onAddTask: (task: Omit<Task, 'id' | 'columnId'>, columnId: ColumnId) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onCompleteTask: (taskId: string) => void;
}

export function KanbanColumn({ column, tasks, onDrop, onAddTask, onUpdateTask, onDeleteTask, onCompleteTask }: KanbanColumnProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    onDrop(e, column.id);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`flex flex-col h-full bg-secondary/50 rounded-lg transition-colors ${
        isDraggingOver ? 'bg-primary/10' : ''
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-lg">{column.title}</h2>
          <span className="text-sm font-bold text-primary bg-primary/20 rounded-full h-6 w-6 flex items-center justify-center">
            {tasks.length}
          </span>
        </div>
        {column.id !== 'completed' && (
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsAddModalOpen(true)}>
            <Plus className="h-5 w-5" />
            <span className="sr-only">Add task</span>
          </Button>
        )}
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto min-h-[200px]">
        {tasks.map((task) => (
          <KanbanTask 
            key={task.id} 
            task={task} 
            onUpdateTask={onUpdateTask} 
            onDeleteTask={onDeleteTask} 
            onCompleteTask={onCompleteTask}
          />
        ))}
      </div>
      <AddTaskDialog 
        isOpen={isAddModalOpen} 
        onOpenChange={setIsAddModalOpen} 
        onSave={(task) => onAddTask(task, column.id)}
        columnId={column.id}
      />
    </div>
  );
}
