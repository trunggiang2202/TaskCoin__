'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import type { ShopItem } from '@/lib/types';
import { initialShopItems } from '@/lib/data';
import { AddShopItemDialog } from './add-item-dialog';
import { ShopItemCard } from './shop-item-card';
import { useToast } from '@/hooks/use-toast';

export function ShopPage() {
  const [items, setItems] = useState<ShopItem[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<ShopItem | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    try {
      const savedItems = localStorage.getItem('kudos-board-shop-items');
      setItems(savedItems ? JSON.parse(savedItems) : initialShopItems);
    } catch (error) {
      console.error("Failed to parse shop items from localStorage", error);
      setItems(initialShopItems);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem('kudos-board-shop-items', JSON.stringify(items));
    }
  }, [items, isClient]);
  
  const handleOpenDialog = (item?: ShopItem) => {
    setItemToEdit(item);
    setIsDialogOpen(true);
  };

  const handleSaveItem = (itemData: Omit<ShopItem, 'id' | 'purchased'> | ShopItem) => {
    if ('id' in itemData) {
      // Editing
      setItems(items.map(i => i.id === itemData.id ? itemData : i));
    } else {
      // Adding new
      const newItem: ShopItem = {
        ...itemData,
        id: `shop-item-${Date.now()}`,
        purchased: false,
      };
      setItems(prev => [...prev, newItem]);
    }
  };
  
  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter(i => i.id !== itemId));
  };
  
  const handlePurchaseItem = (item: ShopItem) => {
     const currentPoints = JSON.parse(localStorage.getItem('kudos-board-points') || '0');
     if (currentPoints < item.price) {
        toast({
            variant: "destructive",
            title: "Not enough coins!",
            description: `You need ${item.price - currentPoints} more coins to buy ${item.name}.`,
        });
        return;
     }

     const newTotalPoints = currentPoints - item.price;
     window.dispatchEvent(new CustomEvent('update-points', { detail: newTotalPoints }));
     
     setItems(items.map(i => i.id === item.id ? { ...i, purchased: true } : i));
     
     toast({
        title: "Purchase successful!",
        description: `You've bought ${item.name}.`,
     });
  };
  
  const handleUnpurchaseItem = (item: ShopItem) => {
    const currentPoints = JSON.parse(localStorage.getItem('kudos-board-points') || '0');
    const newTotalPoints = currentPoints + item.price;
    window.dispatchEvent(new CustomEvent('update-points', { detail: newTotalPoints }));

    setItems(items.map(i => i.id === item.id ? { ...i, purchased: false } : i));
  };

  const handleRefreshItem = (item: ShopItem) => {
    setItems(items.map(i => i.id === item.id ? { ...i, purchased: false } : i));
    toast({
        title: "Item refreshed!",
        description: `${item.name} is available for purchase again.`,
    });
  };

  if (!isClient) {
    return null; // Or a skeleton loader
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="mr-2 h-4 w-4" /> Add Item
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map(item => (
          <ShopItemCard 
            key={item.id} 
            item={item}
            onPurchase={handlePurchaseItem}
            onUnpurchase={handleUnpurchaseItem}
            onRefresh={handleRefreshItem}
            onEdit={() => handleOpenDialog(item)}
            onDelete={() => handleDeleteItem(item.id)}
          />
        ))}
        {items.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-10">
                <p>Your shop is empty.</p>
                <p>Click "Add Item" to add something you want to buy!</p>
            </div>
        )}
      </div>
      
      <AddShopItemDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveItem}
        itemToEdit={itemToEdit}
      />
    </div>
  );
}
