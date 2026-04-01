'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { CircleDollarSign, MoreVertical, Edit, Trash2, ChevronDown, RefreshCw, Undo2 } from 'lucide-react';
import type { ShopItem } from '@/lib/types';

interface ShopItemCardProps {
  item: ShopItem;
  onPurchase: (item: ShopItem) => void;
  onUnpurchase: (item: ShopItem) => void;
  onRefresh: (item: ShopItem) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function ShopItemCard({ item, onPurchase, onUnpurchase, onRefresh, onEdit, onDelete }: ShopItemCardProps) {
  const placeholderImg = "https://placehold.co/600x400/E2E8F0/A0AEC0?text=No+Image";

  const handleDropdownClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const content = (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg">
        <CardHeader className="p-4 flex-row items-start justify-between">
            <a href={item.productUrl || '#'} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
              <CardTitle className="text-lg leading-tight hover:underline">{item.name}</CardTitle>
            </a>
            <div onClick={handleDropdownClick}>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0 -mt-1 -mr-2">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={onEdit}>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow">
            <a href={item.productUrl || '#'} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
              <div className="relative aspect-video w-full rounded-md overflow-hidden bg-muted">
                  <Image
                      src={item.imageUrl || placeholderImg}
                      alt={item.name}
                      fill
                      className="object-contain"
                  />
              </div>
            </a>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <div className="flex items-center gap-1.5 font-bold text-lg">
                <CircleDollarSign className="h-5 w-5 text-yellow-500" />
                <span>{item.price}</span>
            </div>
            <div onClick={handleDropdownClick}>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className={item.purchased ? 'border-green-600 text-green-600' : ''}>
                            {item.purchased ? 'Purchased' : 'Not Purchased'}
                            <ChevronDown className="ml-2 h-4 w-4"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem disabled={item.purchased} onClick={() => onPurchase(item)}>
                            Mark as Purchased
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled={!item.purchased} onClick={() => onUnpurchase(item)}>
                            <Undo2 className="mr-2 h-4 w-4" />
                            <span>Undo Purchase (Refund)</span>
                        </DropdownMenuItem>
                         <DropdownMenuItem disabled={!item.purchased} onClick={() => onRefresh(item)}>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            <span>Refresh (No Refund)</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardFooter>
    </Card>
  );
  
  return content;
}
