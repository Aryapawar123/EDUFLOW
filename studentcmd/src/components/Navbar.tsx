
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../types';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode, user, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled ? 'bg-white/90 dark:bg-background-dark/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
    } border-b border-gray-200 dark:border-gray-800`}>
      <div className="px-4 h-16 flex items-center justify-between max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <h1 className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">StudentCmd</h1>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link className="hover:text-primary transition-colors" to="/">Features</Link>
          {user && <Link className="hover:text-primary transition-colors" to="/dashboard">Dashboard</Link>}
          <a className="hover:text-primary transition-colors cursor-pointer" onClick={() => window.scrollTo({ top: 5000, behavior: 'smooth' })}>Contact</a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleDarkMode}
            aria-label="Toggle theme" 
            className="p-2 text-gray-500 hover:text-primary transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-bold text-secondary dark:text-white">{user.email.split('@')[0]}</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Student</span>
              </div>
              <button 
                onClick={handleLogoutClick}
                className="bg-gray-100 dark:bg-gray-800 p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                title="Logout"
              >
                <span className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            </div>
          ) : (
            <Link to="/auth" className="hidden sm:block text-primary font-semibold text-sm hover:underline">Login</Link>
          )}
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-secondary dark:text-white"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 p-4 space-y-4">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            <Link onClick={() => setMobileMenuOpen(false)} className="text-gray-600 dark:text-gray-300" to="/">Features</Link>
            {user && <Link onClick={() => setMobileMenuOpen(false)} className="text-gray-600 dark:text-gray-300" to="/dashboard">Dashboard</Link>}
          </nav>
          {user ? (
            <button onClick={handleLogoutClick} className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold">Logout</button>
          ) : (
            <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center bg-primary text-white py-2 rounded-lg font-semibold">Login</Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
