import { PlayIcon } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function StartScreen() {
  const { startGame } = useGameStore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(https://c.animaapp.com/mhqk7yamQR3lxQ/img/ai_1.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center px-8 max-w-2xl"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-6xl md:text-7xl font-heading font-bold text-foreground mb-8"
        >
          Puzzle Master
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xl text-gray-300 mb-12 leading-relaxed"
        >
          Slide the tiles to arrange them in the correct order. 
          Complete puzzles to unlock harder levels with bigger grids!
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Button
            size="lg"
            onClick={startGame}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-normal"
          >
            <PlayIcon className="w-6 h-6 mr-3" />
            Start Game
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-16 text-sm text-gray-400"
        >
          <p className="mb-2">How to play:</p>
          <p>Click on tiles adjacent to the empty space to move them</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
