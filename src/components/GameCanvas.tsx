import { useEffect, useRef } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { motion } from 'framer-motion';

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { tiles, gridSize, moveTile } = useGameStore();
  
  const tileSize = 100;
  const gap = 4;
  const canvasSize = gridSize * tileSize + (gridSize - 1) * gap;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw tiles
    tiles.forEach((tile) => {
      if (tile.isEmpty) return;

      const row = Math.floor(tile.currentPosition / gridSize);
      const col = tile.currentPosition % gridSize;
      const x = col * (tileSize + gap);
      const y = row * (tileSize + gap);

      // Tile background with gradient
      const gradient = ctx.createLinearGradient(x, y, x + tileSize, y + tileSize);
      gradient.addColorStop(0, 'hsl(184, 80%, 52%)');
      gradient.addColorStop(1, 'hsl(184, 60%, 42%)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, tileSize, tileSize);

      // Tile border
      ctx.strokeStyle = 'hsl(184, 80%, 62%)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, tileSize, tileSize);

      // Tile number
      ctx.fillStyle = 'hsl(0, 0%, 100%)';
      ctx.font = 'bold 32px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        (tile.correctPosition + 1).toString(),
        x + tileSize / 2,
        y + tileSize / 2
      );
    });
  }, [tiles, gridSize]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const col = Math.floor(x / (tileSize + gap));
    const row = Math.floor(y / (tileSize + gap));
    const position = row * gridSize + col;

    const clickedTile = tiles.find((t) => t.currentPosition === position);
    if (clickedTile && !clickedTile.isEmpty) {
      moveTile(clickedTile.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-center"
    >
      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        onClick={handleCanvasClick}
        className="cursor-pointer rounded-lg"
        style={{
          backgroundColor: 'hsl(220, 8%, 10%)',
          padding: '16px',
        }}
        aria-label="Puzzle game canvas"
      />
    </motion.div>
  );
}
