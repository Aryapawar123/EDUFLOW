
import React from 'react';

interface DashboardPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  return (
    <div className="flex h-screen w-full overflow-hidden font-body bg-background-light dark:bg-slate-dashboard transition-colors duration-200">
      
      {/* Left Sidebar (Slim Navigation Rail) */}
      <nav className="hidden sm:flex w-20 flex-col items-center justify-between border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 z-20 shadow-sm">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-alt/10 text-primary-alt">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          {/* Menu Items */}
          <div className="flex flex-col gap-6">
            <NavItem icon="dashboard" label="Dashboard" active />
            <NavItem icon="map" label="Roadmap" />
            <NavItem icon="folder" label="Docs" />
            <NavItem icon="settings" label="Settings" />
          </div>
        </div>
        {/* Bottom Profile */}
        <button onClick={onLogout} className="group relative h-10 w-10 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700">
          <img alt="Profile" className="h-full w-full object-cover" src="https://picsum.photos/seed/alex/100/100" />
          <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <span className="material-symbols-outlined text-white text-sm">logout</span>
          </span>
        </button>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:hidden">
        <a className="flex flex-col items-center justify-center gap-1 text-primary-alt" href="#">
          <span className="material-symbols-outlined text-2xl">dashboard</span>
          <span className="text-[10px] font-medium">Home</span>
        </a>
        <a className="flex flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
          <span className="material-symbols-outlined text-2xl">map</span>
          <span className="text-[10px] font-medium">Roadmap</span>
        </a>
        <div className="relative -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary-alt text-white shadow-lg shadow-primary-alt/30">
          <span className="material-symbols-outlined text-3xl">add</span>
        </div>
        <a className="flex flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500" href="#">
          <span className="material-symbols-outlined text-2xl">folder</span>
          <span className="text-[10px] font-medium">Docs</span>
        </a>
        <button onClick={onLogout} className="flex flex-col items-center justify-center gap-1 text-slate-400 dark:text-slate-500">
          <span className="material-symbols-outlined text-2xl">logout</span>
          <span className="text-[10px] font-medium">Exit</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden dashboard-scroll pb-20 sm:pb-0">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white/80 dark:bg-slate-900/80 px-4 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome, Alex!</h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Computer Science • Fall 2024</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex h-10 w-64 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-3 border border-transparent focus-within:border-primary-alt/30 focus-within:ring-1 focus-within:ring-primary-alt/20 transition-all">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input className="w-full bg-transparent border-none px-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-0" placeholder="Search tasks..." type="text"/>
            </div>
            <button className="sm:hidden flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500 dark:border-slate-900"></span>
            </button>
            <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8">
          {/* Urgent Action Card */}
          <section className="relative overflow-hidden rounded-xl border-2 border-red-500 bg-white dark:bg-slate-900 p-5 shadow-sm transition-transform hover:scale-[1.01]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-red-50 dark:bg-red-900/20"></div>
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                  <span className="material-symbols-outlined text-2xl">priority_high</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Submit Visa Docs</h2>
                    <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10 dark:bg-red-900/30 dark:text-red-400">Urgent</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your application is on hold until these documents are verified by the admissions office.</p>
                </div>
              </div>
              <button className="w-full shrink-0 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-500 transition-colors sm:w-auto">
                Upload Now
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column: Health & Tracker */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white">Onboarding Health</h3>
                  <button className="text-xs font-medium text-primary-alt hover:text-primary-alt/80">View Details</button>
                </div>
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
                  {/* Radial Progress */}
                  <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800">
                    <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                      <circle className="text-slate-200 dark:text-slate-700" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                      <circle className="text-primary-alt" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" strokeWidth="8"></circle>
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-2xl font-bold text-slate-900 dark:text-white">75%</span>
                      <span className="text-[10px] uppercase text-slate-400">Good</span>
                    </div>
                  </div>
                  {/* Lifecycle Tracker */}
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-900 dark:text-white">
                      <span>Current Stage: <span className="text-primary-alt">Visa Processing</span></span>
                    </div>
                    <div className="relative mt-2 flex items-center justify-between">
                      <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 rounded bg-slate-100 dark:bg-slate-800"></div>
                      <div className="absolute top-1/2 left-0 h-1 w-1/2 -translate-y-1/2 rounded bg-primary-alt"></div>
                      <StatusStep icon="check" label="Admission" completed />
                      <StatusStep icon="flight" label="Visa" active />
                      <StatusStep icon="gavel" label="Compliance" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Priority Pulse */}
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-slate-900 dark:text-white">Priority Pulse</h3>
                <TaskCard 
                  icon="payments" 
                  title="Pay Tuition Deposit" 
                  timeLeft="23h 59m left" 
                  category="Finance" 
                  color="orange" 
                />
                <TaskCard 
                  icon="apartment" 
                  title="Select Dormitory Preference" 
                  dueDate="Due in 2 days" 
                  category="Housing" 
                  color="indigo" 
                />
                <TaskCard 
                  icon="vaccines" 
                  title="Upload Vaccination Record" 
                  dueDate="Due in 5 days" 
                  category="Health" 
                  color="green" 
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6">
              {/* AI Insights Card */}
              <div className="overflow-hidden rounded-xl bg-gradient-to-br from-primary-alt/10 to-blue-50/50 dark:from-primary-alt/20 dark:to-slate-900 border border-primary-alt/20 p-5">
                <div className="mb-3 flex items-center gap-2 text-primary-alt">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <span className="text-sm font-bold uppercase tracking-wider">AI Insights</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                  "Completing your <span className="font-bold text-primary-alt">fee payment</span> today will unlock early access to the LMS system."
                </p>
                <button className="mt-4 w-full rounded-lg bg-white dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-primary-alt shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  Pay Fees Now
                </button>
              </div>

              {/* Upcoming Deadlines */}
              <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-100 dark:border-slate-800">
                <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Upcoming Deadlines</h3>
                <div className="flex flex-col gap-4">
                  <DeadlineItem date="OCT 12" title="Orientation Day 1" />
                  <DeadlineItem date="OCT 15" title="Course Registration" time="9:00 AM EST" active />
                  <DeadlineItem date="OCT 20" title="Housing Allocation" />
                </div>
                <button className="mt-4 flex w-full items-center justify-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
                  View Calendar <span className="material-symbols-outlined text-sm">open_in_new</span>
                </button>
              </div>

              {/* Promo Banner */}
              <div className="rounded-xl bg-white dark:bg-slate-900 p-1 shadow-sm h-32 relative overflow-hidden group">
                <img alt="Students" className="w-full h-full object-cover rounded-lg opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://picsum.photos/seed/campus/400/200" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg flex items-end p-4">
                  <p className="text-white font-medium text-sm">Join the Student Union Club Fair</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

/* --- Dashboard Sub-Components --- */

const NavItem: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <a className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
    active ? 'bg-primary-alt/10 text-primary-alt' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200'
  }`} href="#">
    <span className="material-symbols-outlined">{icon}</span>
    <span className="absolute left-14 hidden rounded bg-slate-800 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:block group-hover:opacity-100 z-50">
      {label}
    </span>
  </a>
);

const StatusStep: React.FC<{ icon: string; label: string; completed?: boolean; active?: boolean }> = ({ icon, label, completed, active }) => (
  <div className="relative z-10 flex flex-col items-center gap-2">
    <div className={`flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-900 transition-all ${
      completed ? 'bg-primary-alt text-white' : 
      active ? 'bg-primary-alt text-white shadow-lg shadow-primary-alt/40' : 
      'bg-slate-200 dark:bg-slate-700 text-slate-400'
    }`}>
      <span className="material-symbols-outlined text-sm">{completed ? 'check' : icon}</span>
    </div>
    <span className={`text-[10px] font-medium ${active ? 'font-bold text-primary-alt' : 'text-slate-500'}`}>
      {label}
    </span>
  </div>
);

const TaskCard: React.FC<{ icon: string; title: string; timeLeft?: string; dueDate?: string; category: string; color: string }> = ({ 
  icon, title, timeLeft, dueDate, category, color 
}) => {
  const colorMap: Record<string, string> = {
    orange: 'bg-orange-50 text-orange-500 dark:bg-orange-900/20',
    indigo: 'bg-indigo-50 text-indigo-500 dark:bg-indigo-900/20',
    green: 'bg-green-50 text-green-500 dark:bg-green-900/20',
  };

  return (
    <div className="group flex items-center justify-between rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm transition-all hover:shadow-md border border-transparent hover:border-primary-alt/20 cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${colorMap[color]}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900 dark:text-white">{title}</span>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            {timeLeft ? (
              <span className="flex items-center gap-1 text-orange-500 font-medium">
                <span className="material-symbols-outlined text-[14px]">timer</span> {timeLeft}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span> {dueDate}
              </span>
            )}
            <span>• {category}</span>
          </div>
        </div>
      </div>
      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary-alt transition-colors">chevron_right</span>
    </div>
  );
};

const DeadlineItem: React.FC<{ date: string; title: string; time?: string; active?: boolean }> = ({ date, title, time, active }) => (
  <div className={`flex gap-3 border-l-2 pl-3 transition-colors ${active ? 'border-primary-alt' : 'border-slate-200 dark:border-slate-700'}`}>
    <div className="flex flex-col">
      <span className={`text-xs font-bold ${active ? 'text-primary-alt' : 'text-slate-400'}`}>{date}</span>
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{title}</span>
      {time && <span className="text-xs text-slate-500">{time}</span>}
    </div>
  </div>
);

export default DashboardPage;
