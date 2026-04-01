'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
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
import { Upload } from 'lucide-react';

const itemSchema = z.object({
  name: z.string().min(1, 'Item name is required'),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  imageUrl: z.string().default(''),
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

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageUrlValue = form.watch('imageUrl');
  
  useEffect(() => {
    if (isOpen) {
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
    }
  }, [itemToEdit, isOpen, form.reset]);

  const onSubmit = (values: ItemFormValues) => {
    if (itemToEdit) {
      onSave({ ...itemToEdit, ...values });
    } else {
      onSave(values);
    }
    onOpenChange(false);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        form.setValue('imageUrl', loadEvent.target?.result as string, { shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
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
              render={() => (
                <FormItem>
                  <FormLabel>Product Image</FormLabel>
                  {imageUrlValue && (
                    <div className="relative mt-2 w-full h-64 rounded-md overflow-hidden bg-muted">
                        <Image
                            src={imageUrlValue}
                            alt="Image preview"
                            fill
                            className="object-contain"
                        />
                    </div>
                  )}
                  <FormControl>
                    <Input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef}
                      accept="image/png, image/jpeg, image/gif, image/webp"
                      onChange={handleFileChange}
                    />
                  </FormControl>
                   <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full mt-2"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      {imageUrlValue ? 'Change Image' : 'Upload Image'}
                    </Button>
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
