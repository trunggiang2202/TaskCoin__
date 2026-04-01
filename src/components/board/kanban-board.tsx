'use client';

import { useState, useEffect, useMemo } from 'react';
import { initialTasks, initialColumns } from '@/lib/data';
import type { Task, ColumnId } from '@/lib/types';
import { KanbanColumn } from './kanban-column';
import { getMotivation } from '@/lib/actions';
import type { ProgressMotivationOutput } from '@/ai/flows/progress-motivation-flow';
import { CelebrationDialog } from './celebration-dialog';
import { useToast } from '@/hooks/use-toast';

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [celebration, setCelebration] = useState<ProgressMotivationOutput | null>(null);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const savedTasks = localStorage.getItem('kudos-board-tasks');
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks(initialTasks);
      }
      const savedPoints = localStorage.getItem('kudos-board-points');
      if (!savedPoints) {
        const initialCompletedPoints = initialTasks.filter(t => t.columnId === 'completed').reduce((sum, task) => sum + task.points, 0);
        localStorage.setItem('kudos-board-points', JSON.stringify(initialCompletedPoints));
        window.dispatchEvent(new CustomEvent('update-points', { detail: initialCompletedPoints }));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    if(isClient) {
      localStorage.setItem('kudos-board-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isClient]);

  const columns = useMemo(() => {
    const grouped: Record<ColumnId, Task[]> = {
      todo: [],
      'in-progress': [],
      completed: [],
    };
    tasks.forEach((task) => {
      grouped[task.columnId].push(task);
    });
    return grouped;
  }, [tasks]);


  const handleAddTask = (task: Omit<Task, 'id' | 'columnId'>, columnId: ColumnId) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      columnId,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) => prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };
  
  const handleDrop = async (e: React.DragEvent<HTMLDivElement>, targetColumnId: ColumnId) => {
    const taskId = e.dataTransfer.getData('taskId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId') as ColumnId;
    
    if (!taskId || !sourceColumnId) return;

    const taskToMove = tasks.find(t => t.id === taskId);
    if (!taskToMove) return;

    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, columnId: targetColumnId } : t)));

    if (sourceColumnId !== 'completed' && targetColumnId === 'completed') {
      try {
        const currentPoints = JSON.parse(localStorage.getItem('kudos-board-points') || '0');
        const newTotalPoints = currentPoints + taskToMove.points;
        
        window.dispatchEvent(new CustomEvent('update-points', { detail: newTotalPoints }));
        
        const tasksToday = tasks.filter(t => t.columnId === 'completed').length + 1; // including current one
        const totalTasks = tasks.length;
        
        const motivation = await getMotivation({
            userName: "Alex",
            taskTitle: taskToMove.title,
            bonusPointsEarned: taskToMove.points,
            completedTasksCount: tasks.filter(t => t.columnId === 'completed').length + 1,
            totalTasks: totalTasks,
            tasksToday: tasksToday,
            totalBonusPoints: newTotalPoints
        });
        setCelebration(motivation);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Uh oh! Something went wrong.",
          description: "We couldn't get your motivational message. But great job anyway!",
        })
      }
    }
  };


  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="px-4 md:px-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {(Object.keys(initialColumns) as ColumnId[]).map((columnId) => (
          <KanbanColumn
            key={columnId}
            column={initialColumns[columnId]}
            tasks={columns[columnId]}
            onDrop={handleDrop}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        ))}
      </div>
      {celebration && <CelebrationDialog motivation={celebration} onOpenChange={(open) => !open && setCelebration(null)} />}
    </div>
  );
}
