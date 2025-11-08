import { useEffect } from 'react';
import { useGameStore } from './stores/gameStore';
import { HeaderBar } from './components/HeaderBar';
import { StartScreen } from './components/StartScreen';
import { GameplayScreen } from './components/GameplayScreen';
import { ResultModal } from './components/ResultModal';
import { Footer } from './components/Footer';

function App() {
  const { gameState, loadHighScore } = useGameStore();

  useEffect(() => {
    loadHighScore();
  }, [loadHighScore]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {gameState !== 'start' && <HeaderBar />}
      
      {gameState === 'start' && <StartScreen />}
      
      {(gameState === 'playing' || gameState === 'completed') && (
        <>
          <GameplayScreen />
          <ResultModal />
        </>
      )}
      
      {gameState === 'start' && <Footer />}
    </div>
  );
}

export default App;
