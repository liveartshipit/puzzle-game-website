import { RotateCcwIcon, HomeIcon, TrophyIcon } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function GameUIOverlay() {
  const { level, moves, timer, resetGame, setGameState, highScore } = useGameStore();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full lg:w-80 space-y-6">
      <Card className="bg-card text-card-foreground p-8 border-border">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Level</p>
            <p className="text-4xl font-heading font-bold text-foreground">{level}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Moves</p>
              <p className="text-2xl font-bold text-foreground">{moves}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">Time</p>
              <p className="text-2xl font-bold text-foreground">{formatTime(timer)}</p>
            </div>
          </div>

          {highScore > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-tertiary">
                <TrophyIcon className="w-5 h-5" />
                <span className="text-sm text-muted-foreground">Best: {highScore} moves</span>
              </div>
            </div>
          )}
        </div>
      </Card>

      <div className="space-y-4">
        <Button
          onClick={resetGame}
          className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-normal"
        >
          <RotateCcwIcon className="w-5 h-5 mr-2" />
          Restart Level
        </Button>
        
        <Button
          onClick={() => setGameState('start')}
          variant="outline"
          className="w-full bg-transparent text-foreground border-border hover:bg-muted hover:text-foreground font-normal"
        >
          <HomeIcon className="w-5 h-5 mr-2" />
          Back to HomeIcon
        </Button>
      </div>
    </div>
  );
}
