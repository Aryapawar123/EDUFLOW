
import React, { useState } from 'react';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLoginClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, onLoginClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="px-4 h-16 flex items-center justify-between max-w-7xl mx-auto w-full">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <h1 className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">StudentCmd</h1>
        </div>

        {/* Desktop Nav */}
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            aria-label="Toggle theme" 
            className="p-2 text-gray-500 hover:text-primary transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300 mr-2">
            <a className="hover:text-primary transition-colors" href="#features">Features</a>
            <a className="hover:text-primary transition-colors" href="#benefits">Benefits</a>
            <a className="hover:text-primary transition-colors" href="#journey">Journey</a>
          </nav>

          <button 
            onClick={onLoginClick}
            className="hidden sm:block text-primary font-semibold text-sm hover:underline"
          >
            Login
          </button>
          
          <button 
            aria-label="Menu" 
            className="md:hidden p-2 text-secondary dark:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-4">
          <a className="text-secondary dark:text-gray-200 font-medium" href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a className="text-secondary dark:text-gray-200 font-medium" href="#benefits" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
          <a className="text-secondary dark:text-gray-200 font-medium" href="#journey" onClick={() => setMobileMenuOpen(false)}>Journey</a>
          <button 
            onClick={() => { setMobileMenuOpen(false); onLoginClick(); }}
            className="bg-primary text-white py-2 px-4 rounded-lg w-full"
          >
            Login / Get Started
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
