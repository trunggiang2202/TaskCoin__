'use client';

import { useState } from 'react';
import { GripVertical, MoreHorizontal, Star, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import type { Task } from '@/lib/types';
import { AddTaskDialog } from './add-task-dialog';

interface KanbanTaskProps {
  task: Task;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export function KanbanTask({ task, onUpdateTask, onDeleteTask }: KanbanTaskProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.setData('sourceColumnId', task.columnId);
    e.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <>
      <Card
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className={`cursor-grab active:cursor-grabbing transition-opacity ${
          isDragging ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <div className="flex items-start p-4">
          <div className="flex-1 space-y-1">
            <CardTitle className="text-base font-semibold">{task.title}</CardTitle>
            {task.description && (
              <CardDescription className="text-sm">{task.description}</CardDescription>
            )}
            <div className="flex items-center pt-2">
              <Star className="h-4 w-4 mr-1 text-yellow-500" />
              <span className="text-sm font-medium text-muted-foreground">{task.points} points</span>
            </div>
          </div>
          
          <div className="flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditModalOpen(true)}>
                  <Edit className="mr-2 h-4 w-4" />
                  <span>Edit</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDeleteTask(task.id)} className="text-destructive focus:text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <GripVertical className="h-6 w-6 text-muted-foreground/50 cursor-grab" />
          </div>
        </div>
      </Card>
      <AddTaskDialog
        isOpen={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        taskToEdit={task}
        onSave={onUpdateTask}
        columnId={task.columnId}
      />
    </>
  );
}
