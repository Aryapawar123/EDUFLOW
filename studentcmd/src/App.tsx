
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import DashboardPage from './components/DashboardPage';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<'landing' | 'auth' | 'dashboard'>('landing');

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const navigateToAuth = () => setCurrentView('auth');
  const navigateToHome = () => setCurrentView('landing');
  const navigateToDashboard = () => setCurrentView('dashboard');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {currentView === 'landing' && (
        <LandingPage 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onLoginClick={navigateToAuth} 
        />
      )}
      {currentView === 'auth' && (
        <AuthPage 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onBackToHome={navigateToHome}
          onLoginSuccess={navigateToDashboard}
        />
      )}
      {currentView === 'dashboard' && (
        <DashboardPage 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme}
          onLogout={() => setCurrentView('landing')}
        />
      )}
    </div>
  );
};

export default App;
