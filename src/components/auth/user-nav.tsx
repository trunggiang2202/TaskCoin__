'use client';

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
      <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
        <Skeleton className="h-5 w-5 rounded-full" />
        <Skeleton className="h-6 w-10" />
      </div>
    );
  }


  return (
    <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1">
      <CircleDollarSign className="h-5 w-5 text-yellow-500" />
      <span className="font-semibold text-lg text-secondary-foreground">{totalPoints}</span>
    </div>
  );
}
