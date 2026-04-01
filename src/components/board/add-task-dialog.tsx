'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { Task, ColumnId } from '@/lib/types';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  points: z.coerce.number().min(1, 'Please select a difficulty level'),
});

type TaskFormValues = z.infer<typeof taskSchema>;

interface AddTaskDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (task: any) => void; // Can be a new task partial or a full updated task
  taskToEdit?: Task;
  columnId: ColumnId;
}

export function AddTaskDialog({ isOpen, onOpenChange, onSave, taskToEdit, columnId }: AddTaskDialogProps) {
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      points: 10,
    },
  });
  
  useEffect(() => {
    if (taskToEdit) {
      form.reset(taskToEdit);
    } else {
      form.reset({ title: '', points: 10 });
    }
  }, [taskToEdit, isOpen, form]);

  const onSubmit = (values: TaskFormValues) => {
    if (taskToEdit) {
      onSave({ ...taskToEdit, ...values });
    } else {
      onSave(values);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{taskToEdit ? 'Edit Task' : 'Add Task'}</DialogTitle>
          <DialogDescription>
            {taskToEdit ? 'Make changes to your task.' : 'Fill out the details for your new task.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="points"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Mức độ</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={`${field.value}`}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="5" id="points-easy" />
                        </FormControl>
                        <FormLabel htmlFor="points-easy" className="font-normal">
                          Dễ
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="10" id="points-medium" />
                        </FormControl>
                        <FormLabel htmlFor="points-medium" className="font-normal">
                          Trung bình
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="20" id="points-hard" />
                        </FormControl>
                        <FormLabel htmlFor="points-hard" className="font-normal">
                          Khó
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
