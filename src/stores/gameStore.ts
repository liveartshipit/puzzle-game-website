import { create } from 'zustand';

export type GameState = 'start' | 'playing' | 'paused' | 'completed';

interface Tile {
  id: number;
  currentPosition: number;
  correctPosition: number;
  isEmpty: boolean;
}

interface GameStore {
  gameState: GameState;
  level: number;
  moves: number;
  timer: number;
  tiles: Tile[];
  gridSize: number;
  soundEnabled: boolean;
  highScore: number;
  
  setGameState: (state: GameState) => void;
  startGame: () => void;
  resetGame: () => void;
  moveTile: (tileId: number) => void;
  incrementTimer: () => void;
  toggleSound: () => void;
  nextLevel: () => void;
  loadHighScore: () => void;
  saveHighScore: () => void;
}

const initializeTiles = (gridSize: number): Tile[] => {
  const totalTiles = gridSize * gridSize;
  const tiles: Tile[] = [];
  
  for (let i = 0; i < totalTiles; i++) {
    tiles.push({
      id: i,
      currentPosition: i,
      correctPosition: i,
      isEmpty: i === totalTiles - 1,
    });
  }
  
  return tiles;
};

const shuffleTiles = (tiles: Tile[]): Tile[] => {
  const shuffled = [...tiles];
  const emptyTile = shuffled.find(t => t.isEmpty)!;
  const gridSize = Math.sqrt(tiles.length);
  
  // Perform random valid moves to ensure solvability
  for (let i = 0; i < 100; i++) {
    const emptyPos = emptyTile.currentPosition;
    const row = Math.floor(emptyPos / gridSize);
    const col = emptyPos % gridSize;
    
    const validMoves: number[] = [];
    if (row > 0) validMoves.push(emptyPos - gridSize); // up
    if (row < gridSize - 1) validMoves.push(emptyPos + gridSize); // down
    if (col > 0) validMoves.push(emptyPos - 1); // left
    if (col < gridSize - 1) validMoves.push(emptyPos + 1); // right
    
    const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
    const tileToMove = shuffled.find(t => t.currentPosition === randomMove)!;
    
    const temp = tileToMove.currentPosition;
    tileToMove.currentPosition = emptyTile.currentPosition;
    emptyTile.currentPosition = temp;
  }
  
  return shuffled;
};

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: 'start',
  level: 1,
  moves: 0,
  timer: 0,
  tiles: initializeTiles(3),
  gridSize: 3,
  soundEnabled: true,
  highScore: 0,
  
  setGameState: (state) => set({ gameState: state }),
  
  startGame: () => {
    const { gridSize } = get();
    const tiles = shuffleTiles(initializeTiles(gridSize));
    set({
      gameState: 'playing',
      moves: 0,
      timer: 0,
      tiles,
    });
  },
  
  resetGame: () => {
    const { gridSize } = get();
    const tiles = shuffleTiles(initializeTiles(gridSize));
    set({
      moves: 0,
      timer: 0,
      tiles,
      gameState: 'playing',
    });
  },
  
  moveTile: (tileId) => {
    const { tiles, gridSize, moves } = get();
    const tile = tiles.find(t => t.id === tileId);
    const emptyTile = tiles.find(t => t.isEmpty);
    
    if (!tile || !emptyTile || tile.isEmpty) return;
    
    const tilePos = tile.currentPosition;
    const emptyPos = emptyTile.currentPosition;
    const tileRow = Math.floor(tilePos / gridSize);
    const tileCol = tilePos % gridSize;
    const emptyRow = Math.floor(emptyPos / gridSize);
    const emptyCol = emptyPos % gridSize;
    
    const isAdjacent = 
      (Math.abs(tileRow - emptyRow) === 1 && tileCol === emptyCol) ||
      (Math.abs(tileCol - emptyCol) === 1 && tileRow === emptyRow);
    
    if (!isAdjacent) return;
    
    const newTiles = tiles.map(t => {
      if (t.id === tileId) {
        return { ...t, currentPosition: emptyPos };
      }
      if (t.isEmpty) {
        return { ...t, currentPosition: tilePos };
      }
      return t;
    });
    
    const isCompleted = newTiles.every(t => t.currentPosition === t.correctPosition);
    
    set({
      tiles: newTiles,
      moves: moves + 1,
      gameState: isCompleted ? 'completed' : 'playing',
    });
    
    if (isCompleted) {
      get().saveHighScore();
    }
  },
  
  incrementTimer: () => {
    const { gameState, timer } = get();
    if (gameState === 'playing') {
      set({ timer: timer + 1 });
    }
  },
  
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  
  nextLevel: () => {
    const { level } = get();
    const newLevel = level + 1;
    const newGridSize = Math.min(3 + Math.floor(newLevel / 3), 5);
    const tiles = shuffleTiles(initializeTiles(newGridSize));
    
    set({
      level: newLevel,
      gridSize: newGridSize,
      moves: 0,
      timer: 0,
      tiles,
      gameState: 'playing',
    });
  },
  
  loadHighScore: () => {
    const stored = localStorage.getItem('puzzle-high-score');
    if (stored) {
      set({ highScore: parseInt(stored, 10) });
    }
  },
  
  saveHighScore: () => {
    const { moves, highScore } = get();
    if (highScore === 0 || moves < highScore) {
      set({ highScore: moves });
      localStorage.setItem('puzzle-high-score', moves.toString());
    }
  },
}));
