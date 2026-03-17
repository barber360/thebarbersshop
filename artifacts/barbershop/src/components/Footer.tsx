import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <Scissors className="h-6 w-6 text-primary" />
          <span className="font-display text-xl tracking-widest text-foreground font-bold uppercase">
            The Barber's <span className="text-primary">Shop</span>
          </span>
        </div>

        <div className="text-center md:text-right">
          <p className="text-muted-foreground text-sm font-light">
            &copy; {new Date().getFullYear()} The Barber's Shop. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm font-light mt-1">
            West Edmonton Mall, Edmonton, AB
          </p>
        </div>
        
      </div>
    </footer>
  );
}
