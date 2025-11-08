import { TrophyIcon, PlayIcon, HomeIcon } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { motion } from 'framer-motion';

export function ResultModal() {
  const { gameState, level, moves, timer, nextLevel, setGameState } = useGameStore();
  const isOpen = gameState === 'completed';

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="bg-card text-card-foreground border-border max-w-md">
        <DialogHeader>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-1 flex items-center justify-center">
              <TrophyIcon className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          
          <DialogTitle className="text-3xl font-heading font-bold text-center text-foreground">
            Level Complete!
          </DialogTitle>
          
          <DialogDescription className="text-center text-muted-foreground text-base">
            Congratulations! You've completed level {level}
          </DialogDescription>
        </DialogHeader>

        <div 
          className="my-8 p-6 rounded-lg relative overflow-hidden"
          style={{
            backgroundImage: `url(https://c.animaapp.com/mhqk7yamQR3lxQ/img/ai_3.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <div className="relative z-10 grid grid-cols-2 gap-6 text-center">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Moves</p>
              <p className="text-3xl font-bold text-foreground">{moves}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">Time</p>
              <p className="text-3xl font-bold text-foreground">{formatTime(timer)}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Button
            onClick={nextLevel}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-normal"
          >
            <PlayIcon className="w-5 h-5 mr-2" />
            Next Level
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
      </DialogContent>
    </Dialog>
  );
}
