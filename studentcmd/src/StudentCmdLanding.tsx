import React from "react";

export default function StudentCmdLanding() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-secondary min-h-screen flex flex-col overflow-x-hidden">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="px-4 h-16 flex items-center justify-between max-w-7xl mx-auto w-full">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <h1 className="font-display text-lg font-bold dark:text-white">
              StudentCmd
            </h1>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-500 hover:text-primary rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <span className="material-symbols-outlined text-[20px]">
                light_mode
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300 mr-2">
              <a href="#" className="hover:text-primary">Features</a>
              <a href="#" className="hover:text-primary">Benefits</a>
              <a href="#" className="hover:text-primary">How It Works</a>
            </nav>

            <a href="#" className="hidden sm:block text-primary font-semibold text-sm">
              Login
            </a>

            <button className="md:hidden p-2">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto">
        <section className="px-4 pt-8 pb-12 md:py-16 lg:py-24 flex flex-col md:flex-row gap-10 items-center">

          {/* Left Text */}
          <div className="flex-1 flex flex-col gap-6 text-left max-w-2xl">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                AI-Powered Platform
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold dark:text-white leading-tight">
              A Single Digital Gateway to a{" "}
              <span className="text-primary">Smooth Beginning</span>
            </h1>

            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-lg">
              Reduce drop-offs and administrative load with our AI-driven
              onboarding command center.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-xl shadow-glow">
                Get Started
              </button>

              <button className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 py-3 px-8 rounded-xl">
                Login
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 w-full relative">
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVkia0bdw5qcSj2QLifK7mNPXpAkLIuNOmpL5vPJy_UtVPa82AxkFXa2Wfb8cjOC4ShD0xFf7uHtwLr6TpwUaLtkfoKYH5aQ6S63hdZpmRtl7iSdtWIuMhRaLE6zbSeorYJ2-Fyaoj0PhAo20pvv8ssVtJEXweY6JINCfWi5P2nEriWLYrrNcLMXc3eHGBxDQSr4Qq4Fa8BXuVlVMK98X4lAeXWL_RzhbgIwL43ug9U2YG-LJo9gtQE-3Fvx_loU5-4dvYeQI_M0E"
                alt="Dashboard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </section>

        {/* ================= STATS ================= */}
        <section className="py-8 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
          <div className="px-4 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            {[
              { value: "50%", label: "Fewer Queries" },
              { value: "2x", label: "Faster Enrollment" },
              { value: "24/7", label: "Auto-Support" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl md:text-4xl font-bold text-primary font-display">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="px-4 py-16 md:py-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold dark:text-white mb-4">
              Command Center Features
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Everything you need to manage student onboarding efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "dashboard",
                title: "Control Tower",
                desc: "Centralized dashboard for all student data.",
              },
              {
                icon: "shield",
                title: "Deadline Shield",
                desc: "Predictive alerts for missing deadlines.",
              },
              {
                icon: "description",
                title: "Smart Docs",
                desc: "Automated document verification powered by OCR.",
              },
              {
                icon: "smart_toy",
                title: "24/7 Support",
                desc: "AI chatbot for instant query resolution.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-soft"
              >
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-[28px]">
                    {feature.icon}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-100 dark:bg-gray-950 pt-16 pb-8 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          © 2024 StudentCmd Inc. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
