import { Volume2Icon, VolumeXIcon, SettingsIcon } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import { Button } from '@/components/ui/button';

export function HeaderBar() {
  const { soundEnabled, toggleSound } = useGameStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-heading font-bold text-foreground">
          Puzzle Master
        </h1>
        
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSound}
            className="bg-transparent text-foreground hover:bg-muted hover:text-foreground"
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          >
            {soundEnabled ? (
              <Volume2Icon className="w-6 h-6" />
            ) : (
              <VolumeXIcon className="w-6 h-6" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="bg-transparent text-foreground hover:bg-muted hover:text-foreground"
            aria-label="Settings"
          >
            <SettingsIcon className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
