'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CircleDollarSign } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

type UserNavProps = {
  totalPoints: number;
};

export function UserNav({ totalPoints }: UserNavProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-6 w-10" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </div>
    );
  }


  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
        <CircleDollarSign className="h-5 w-5 text-yellow-500" />
        <span className="font-semibold text-lg text-secondary-foreground">{totalPoints}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://picsum.photos/seed/kudos/100/100" data-ai-hint="person portrait" alt="Alex Green" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">Alex Green</p>
              <p className="text-xs leading-none text-muted-foreground">alex@example.com</p>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
