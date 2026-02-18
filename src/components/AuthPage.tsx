
import React, { useState } from 'react';

interface AuthPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBackToHome: () => void;
  onLoginSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ isDarkMode, toggleTheme, onBackToHome, onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 800);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-secondary dark:text-gray-100 antialiased min-h-screen flex flex-col relative overflow-hidden font-sans">
      {/* Subtle Background Decoration suggesting AI/Tech */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[30%] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[20%] bg-blue-400/5 rounded-full blur-3xl"></div>
      </div>

      {/* Top Bar with Theme Toggle */}
      <div className="relative z-10 flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={onBackToHome}
        >
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-secondary dark:text-white">StudentCmd</span>
        </div>
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          aria-label="Toggle theme" 
          className="flex items-center justify-center p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 z-10 w-full max-w-md mx-auto">
        {/* Authentication Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft w-full p-6 md:p-8 relative border border-gray-100 dark:border-gray-700">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-bold text-secondary dark:text-white mb-2">
              {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {authMode === 'login' 
                ? 'Sign in to your student command center' 
                : 'Join the next-gen onboarding experience'}
            </p>
          </div>

          {/* Sliding Toggle: Login / Register */}
          <div className="bg-gray-100 dark:bg-gray-900/50 p-1 rounded-xl flex mb-8 relative">
            <div 
              className={`w-1/2 h-[calc(100%-8px)] absolute top-1 bg-white dark:bg-gray-700 rounded-lg shadow-sm transition-all duration-300 ease-in-out z-0 ${
                authMode === 'login' ? 'left-1' : 'left-[calc(50%)]'
              }`}
            ></div>
            
            <button 
              onClick={() => setAuthMode('login')}
              className={`relative z-10 flex-1 py-2.5 text-center text-sm font-semibold font-display rounded-lg transition-colors ${
                authMode === 'login' ? 'text-secondary dark:text-white' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Login
            </button>
            <button 
              onClick={() => setAuthMode('register')}
              className={`relative z-10 flex-1 py-2.5 text-center text-sm font-semibold font-display rounded-lg transition-colors ${
                authMode === 'register' ? 'text-secondary dark:text-white' : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Register
            </button>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="block font-display text-sm font-medium text-secondary dark:text-gray-200" htmlFor="email">
                Email or Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <input 
                  required
                  className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-3 pl-10 pr-4 text-sm text-secondary dark:text-white placeholder-gray-400 focus:border-primary focus:ring-primary shadow-sm transition-all outline-none border hover:border-gray-300 dark:hover:border-gray-600" 
                  id="email" 
                  name="email" 
                  placeholder="student@university.edu" 
                  type="text"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-display text-sm font-medium text-secondary dark:text-gray-200" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input 
                  required
                  className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-3 pl-10 pr-10 text-sm text-secondary dark:text-white placeholder-gray-400 focus:border-primary focus:ring-primary shadow-sm transition-all outline-none border hover:border-gray-300 dark:hover:border-gray-600" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••••••" 
                  type={showPassword ? "text" : "password"}
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-secondary dark:hover:text-white transition-colors" 
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 checked:bg-primary checked:border-primary transition-all" type="checkbox"/>
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                  </span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-secondary dark:group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a className="text-sm font-display font-medium text-primary hover:text-primary-dark transition-colors" href="#">
                Forgot Password?
              </a>
            </div>

            <button 
              disabled={loading}
              className={`w-full bg-primary hover:bg-primary-dark text-white font-display font-semibold py-3.5 px-4 rounded-xl shadow-glow transition-all duration-200 transform active:scale-[0.98] flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`} 
              type="submit"
            >
              <span>{loading ? 'Processing...' : (authMode === 'login' ? 'Login' : 'Sign Up')}</span>
              {!loading && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-100 dark:border-gray-700"></div>
              <span className="flex-shrink-0 mx-4 text-xs font-medium text-gray-400 uppercase tracking-wider font-display">Or continue with</span>
              <div className="flex-grow border-t border-gray-100 dark:border-gray-700"></div>
            </div>
            <div className="flex gap-4 mt-4 justify-center">
              <button className="flex-1 flex items-center justify-center h-12 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800 group relative overflow-hidden">
                <img className="w-6 h-6" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" />
              </button>
              <button className="flex-1 flex items-center justify-center h-12 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800 group relative overflow-hidden">
                <div className="w-6 h-6 text-secondary dark:text-white">
                  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.24.7-.46 1.42-1.03 2.14-1.69 2.13-1.09 1.54-1.5 1.94zm-1.85-15.04c.49-1.25.04-3.24-1.68-4.24-1.29 1.34-.84 3.42-.08 4.6 1.09.28 1.49-.15 1.76-.36z"></path>
                  </svg>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="font-semibold text-secondary dark:text-white hover:text-primary transition-colors"
              >
                {authMode === 'login' ? 'Register now' : 'Login now'}
              </button>
            </p>
          </div>
        </div>
      </main>

      <div className="relative z-10 py-6 text-center">
        <p className="text-xs text-gray-400 dark:text-gray-500">© 2024 StudentCmd. Secure Onboarding Command Center.</p>
      </div>
    </div>
  );
};

export default AuthPage;
