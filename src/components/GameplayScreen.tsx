import { useEffect } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { GameCanvas } from './GameCanvas';
import { GameUIOverlay } from './GameUIOverlay';

export function GameplayScreen() {
  const { incrementTimer } = useGameStore();

  useEffect(() => {
    const interval = setInterval(() => {
      incrementTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [incrementTimer]);

  return (
    <div className="min-h-screen pt-24 pb-16 px-8 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-start justify-center gap-12">
          <div className="flex-1 flex items-center justify-center">
            <GameCanvas />
          </div>
          
          <div className="w-full lg:w-auto">
            <GameUIOverlay />
          </div>
        </div>
      </div>
    </div>
  );
}
