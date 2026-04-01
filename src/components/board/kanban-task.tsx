'use client';

import { useState } from 'react';
import { GripVertical, MoreHorizontal, CircleDollarSign, Edit, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import type { Task, Subtask } from '@/lib/types';
import { AddTaskDialog } from './add-task-dialog';
import { SubtaskItem } from './subtask-item';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

interface KanbanTaskProps {
  task: Task;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onCompleteTask: (taskId: string) => void;
}

export function KanbanTask({ task, onUpdateTask, onDeleteTask, onCompleteTask }: KanbanTaskProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.setData('sourceColumnId', task.columnId);
    e.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };
  
  const handleUpdateSubtask = (updatedSubtask: Subtask, index: number) => {
    const newSubtasks = [...(task.subtasks || [])];
    newSubtasks[index] = updatedSubtask;
    onUpdateTask({ ...task, subtasks: newSubtasks });
  };
  
  const handleDeleteSubtask = (index: number) => {
    const newSubtasks = [...(task.subtasks || [])];
    newSubtasks.splice(index, 1);
    onUpdateTask({ ...task, subtasks: newSubtasks });
  };
  
  const handleAddTopLevelSubtask = () => {
    if (newSubtaskTitle.trim() === '') return;
    const newSubtask: Subtask = {
      id: `subtask-${Date.now()}`,
      title: newSubtaskTitle,
      completed: false,
      subtasks: [],
    };
    const newSubtasks = [...(task.subtasks || []), newSubtask];
    onUpdateTask({ ...task, subtasks: newSubtasks });
    setNewSubtaskTitle('');
  };

  const handleComplete = (checked: boolean | 'indeterminate') => {
    if (checked) {
      if (task.columnId !== 'completed') {
        onCompleteTask(task.id);
      }
    } else {
      if (task.columnId === 'completed') {
        onUpdateTask({ ...task, columnId: 'in-progress', completedAt: undefined });
      }
    }
  };

  return (
    <>
      <Card
        draggable={task.columnId !== 'completed'}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className={`cursor-grab active:cursor-grabbing transition-opacity ${
          isDragging ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <div className="flex items-start p-4">
          <Checkbox 
            id={`task-complete-${task.id}`}
            checked={task.columnId === 'completed'}
            onCheckedChange={handleComplete}
            className="mr-3 mt-1"
          />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
                <label htmlFor={`task-complete-${task.id}`} className={`text-base font-semibold ${task.columnId === 'completed' ? 'line-through text-muted-foreground' : 'cursor-pointer'}`}>{task.title}</label>
                <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2" onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}>
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center">
                <CircleDollarSign className="h-4 w-4 mr-1 text-yellow-500" />
                <span className="text-sm font-medium text-muted-foreground">{task.points} coin</span>
              </div>
              {task.isRecurring && (
                <div className="flex items-center text-muted-foreground">
                  <span className="text-sm font-medium">Repeat</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center pl-2">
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
            {task.columnId !== 'completed' && <GripVertical className="h-6 w-6 text-muted-foreground/50" />}
          </div>
        </div>

        {isExpanded && (task.subtasks?.length || 0) > 0 && <CardContent className="pt-0 px-4 pb-4">
            <div className="border-t -mx-4 my-2"></div>
            <h3 className="text-sm font-semibold mb-2">Checklist</h3>
            <div className="space-y-1">
                {(task.subtasks || []).map((subtask, index) => (
                    <SubtaskItem 
                        key={subtask.id} 
                        subtask={subtask} 
                        onUpdate={(updated) => handleUpdateSubtask(updated, index)}
                        onDelete={() => handleDeleteSubtask(index)}
                        level={0}
                    />
                ))}
            </div>
        </CardContent>}
        
        {isExpanded && task.columnId !== 'completed' && <CardContent className="pt-0 px-4 pb-4">
             {(task.subtasks?.length || 0) > 0 && <div className="border-t -mx-4 my-2"></div>}
            <div className="flex items-center gap-2 mt-2">
                <Input 
                    placeholder="Add subtask..."
                    value={newSubtaskTitle}
                    onChange={e => setNewSubtaskTitle(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddTopLevelSubtask();
                        }
                    }}
                    className="h-8"
                />
                <Button onClick={handleAddTopLevelSubtask} className="h-8">Add</Button>
            </div>
        </CardContent>}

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
