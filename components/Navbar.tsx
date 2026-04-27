import { Lightbulb } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#111111]/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <Lightbulb className="w-8 h-8 text-primary group-hover:drop-shadow-[0_0_10px_rgba(255,193,7,0.8)] transition-all" />
            <span className="text-xl font-bold tracking-tighter text-white">
              do my project
            </span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="#services" className="text-sm font-medium hover:text-white transition-colors">
              Services
            </Link>
            <Link href="#portfolio" className="text-sm font-medium hover:text-white transition-colors">
              Portfolio
            </Link>
            <Link 
              href="#quote" 
              className="text-sm font-medium bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/30 hover:bg-primary hover:text-black transition-all shadow-[0_0_15px_rgba(255,193,7,0.15)] hover:shadow-[0_0_20px_rgba(255,193,7,0.4)]"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
