'use client';

import { Coins } from 'lucide-react';
import { UserNav } from '@/components/auth/user-nav';
import { useState, useEffect } from 'react';

export function BoardHeader() {
  // We manage total points here to persist it across board re-renders
  // In a real app, this would come from a database or a global state management solution.
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    const savedPoints = localStorage.getItem('task-coin-points');
    if (savedPoints) {
      setTotalPoints(JSON.parse(savedPoints));
    }
  }, []);

  // Effect to listen for points update from the board
  useEffect(() => {
    const handlePointsUpdate = (event: Event) => {
      const customEvent = event as CustomEvent;
      const newTotal = customEvent.detail;
      setTotalPoints(newTotal);
      localStorage.setItem('task-coin-points', JSON.stringify(newTotal));
    };

    window.addEventListener('update-points', handlePointsUpdate);
    return () => {
      window.removeEventListener('update-points', handlePointsUpdate);
    };
  }, []);

  return (
    <header className="border-b">
      <div className="flex h-16 items-center px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Coins className="w-8 h-8 text-yellow-500" />
          <h1 className="text-2xl font-bold tracking-tight text-yellow-500">TaskCoin</h1>
        </div>
        <div className="ml-auto flex items-center space-x-4">
          <UserNav totalPoints={totalPoints} />
        </div>
      </div>
    </header>
  );
}
