export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border py-12">
      <div className="container mx-auto px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-heading font-bold text-foreground">
            Puzzle Master
          </h2>
          
          <p className="text-muted-foreground leading-relaxed">
            A browser-based puzzle game that challenges your problem-solving skills. 
            Slide tiles to arrange them in the correct order and progress through 
            increasingly difficult levels. Perfect for quick brain training sessions 
            or extended puzzle-solving marathons.
          </p>
          
          <div className="pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2024 Puzzle Master. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
