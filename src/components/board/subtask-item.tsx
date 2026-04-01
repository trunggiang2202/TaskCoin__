'use client';

import { useState } from 'react';
import { Subtask } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Edit } from 'lucide-react';

interface SubtaskItemProps {
  subtask: Subtask;
  onUpdate: (updatedSubtask: Subtask) => void;
  onDelete: () => void;
  level: number;
}

export function SubtaskItem({ subtask, onUpdate, onDelete, level }: SubtaskItemProps) {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(subtask.title);

  const handleToggleCompleted = () => {
    onUpdate({ ...subtask, completed: !subtask.completed });
  };
  
  const handleUpdateTitle = () => {
    if (editedTitle.trim() !== '' && editedTitle !== subtask.title) {
        onUpdate({ ...subtask, title: editedTitle });
    }
    setIsEditing(false);
  };

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim() === '') return;
    const newSubtask: Subtask = {
      id: `subtask-${Date.now()}-${Math.random()}`,
      title: newSubtaskTitle,
      completed: false,
      subtasks: [],
    };
    onUpdate({ ...subtask, subtasks: [...subtask.subtasks, newSubtask] });
    setNewSubtaskTitle('');
    setIsAdding(false);
  };

  const handleUpdateSubtask = (updatedChild: Subtask, index: number) => {
    const newSubtasks = [...subtask.subtasks];
    newSubtasks[index] = updatedChild;
    onUpdate({ ...subtask, subtasks: newSubtasks });
  };
  
  const handleDeleteSubtask = (index: number) => {
    const newSubtasks = [...subtask.subtasks];
    newSubtasks.splice(index, 1);
    onUpdate({ ...subtask, subtasks: newSubtasks });
  };

  return (
    <div style={{ paddingLeft: `${level > 0 ? 24 : 0}px` }} className="py-1">
      <div className="flex items-center gap-2 group">
        <Checkbox
          id={subtask.id}
          checked={subtask.completed}
          onCheckedChange={handleToggleCompleted}
        />
        {isEditing ? (
            <Input
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                onBlur={handleUpdateTitle}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        handleUpdateTitle();
                    }
                    if (e.key === 'Escape') {
                        setIsEditing(false);
                        setEditedTitle(subtask.title);
                    }
                }}
                className="h-8"
                autoFocus
            />
        ) : (
            <label htmlFor={subtask.id} className={`text-sm ${subtask.completed ? 'line-through text-muted-foreground' : ''}`}>
              {subtask.title}
            </label>
        )}
        <div className="ml-auto flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setIsEditing(true); setEditedTitle(subtask.title); }}>
                <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsAdding(!isAdding)}>
                <Plus className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={onDelete}>
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
      </div>
      {isAdding && (
        <div className="flex items-center gap-2 mt-2" style={{ paddingLeft: '24px' }}>
          <Input
            placeholder="Add subtask..."
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSubtask(); } }}
            className="h-8"
          />
          <Button onClick={handleAddSubtask} className="h-8">Add</Button>
        </div>
      )}
      {subtask.subtasks && (
        <div className="mt-1">
          {subtask.subtasks.map((child, index) => (
            <SubtaskItem
              key={child.id}
              subtask={child}
              onUpdate={(updated) => handleUpdateSubtask(updated, index)}
              onDelete={() => handleDeleteSubtask(index)}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
