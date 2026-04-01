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
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { ShopItem } from '@/lib/types';

const itemSchema = z.object({
  name: z.string().min(1, 'Item name is required'),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  imageUrl: z.string().url('Must be a valid URL').or(z.literal('')),
  productUrl: z.string().url('Must be a valid URL').or(z.literal('')),
});

type ItemFormValues = z.infer<typeof itemSchema>;

interface AddShopItemDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (itemData: Omit<ShopItem, 'id' | 'purchased'> | ShopItem) => void;
  itemToEdit?: ShopItem;
}

export function AddShopItemDialog({ isOpen, onOpenChange, onSave, itemToEdit }: AddShopItemDialogProps) {
  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      price: 0,
      imageUrl: '',
      productUrl: '',
    },
  });
  
  useEffect(() => {
    if (itemToEdit) {
      form.reset({
        name: itemToEdit.name,
        price: itemToEdit.price,
        imageUrl: itemToEdit.imageUrl,
        productUrl: itemToEdit.productUrl,
      });
    } else {
      form.reset({
        name: '',
        price: 0,
        imageUrl: '',
        productUrl: '',
      });
    }
  }, [itemToEdit, isOpen, form]);

  const onSubmit = (values: ItemFormValues) => {
    if (itemToEdit) {
      onSave({ ...itemToEdit, ...values });
    } else {
      onSave(values);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{itemToEdit ? 'Edit Item' : 'Add New Item'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (Coins)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://example.com/image.png" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="productUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product URL</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="https://example.com/product" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
