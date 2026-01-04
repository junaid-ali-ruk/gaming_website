import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, LogIn, Menu, X, Gamepad2 } from 'lucide-react';
import clsx from 'clsx';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#362348]/50 bg-background-dark/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 text-white group cursor-pointer">
          <div className="size-8 relative">
            <div className="absolute inset-0 bg-primary blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <Gamepad2 className="relative z-10 w-full h-full text-white" />
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">NEXUS</h2>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-10">
          {['Games', 'News', 'Tournaments', 'Store'].map((item) => (
            <a key={item} href="#" className="nav-link text-sm font-medium uppercase tracking-widest text-gray-300 hover:text-accent transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-accent w-5 h-5" />
            <input
              className="bg-[#362348] border border-transparent focus:border-primary text-white text-sm rounded-lg block w-full pl-10 p-2.5 outline-none transition-all placeholder-accent/70 w-64 focus:ring-1 focus:ring-primary"
              placeholder="Search games..."
            />
          </div>
          <button className="hidden sm:flex bg-primary hover:bg-primary-dark text-white text-sm font-bold py-2.5 px-5 rounded-lg transition-colors items-center gap-2">
            <LogIn className="w-5 h-5" />
            <span>Log In</span>
          </button>
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={clsx(
        "lg:hidden fixed inset-x-0 top-20 bg-background-dark/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden",
        isMobileMenuOpen ? "h-auto py-8" : "h-0 py-0"
      )}>
        <div className="flex flex-col items-center gap-6">
          {['Games', 'News', 'Tournaments', 'Store'].map((item) => (
            <a key={item} href="#" className="text-lg font-medium uppercase tracking-widest text-white hover:text-primary transition-colors">
              {item}
            </a>
          ))}
          <button className="flex bg-primary hover:bg-primary-dark text-white text-sm font-bold py-3 px-8 rounded-lg transition-colors items-center gap-2">
            <LogIn className="w-5 h-5" />
            <span>Log In</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
