import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 bg-surface border-b border-outline-variant">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-container-max mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[32px]">science</span>
            <span className="text-headline-md font-headline-md font-extrabold text-on-surface">NeuroSearch</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/console" className="bg-primary text-on-primary px-5 py-2 rounded-lg font-label-md text-label-md font-bold transition-all hover:bg-primary-container active:scale-95">
              Launch Console
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 pt-32 pb-24 px-6 max-w-container-max mx-auto flex flex-col items-center justify-center">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center text-center max-w-4xl"
        >
       

          <h1 className="font-display-lg text-display-lg md:text-6xl md:leading-tight font-extrabold text-on-surface mb-6 tracking-tight">
            Uncover deep insights with <br /> Autonomous Research
          </h1>

          <p className="font-body-lg text-body-lg text-secondary max-w-2xl mx-auto mb-10">
            Leverage multimodal agents to search, scrape, analyze, and synthesize the web's knowledge. Get comprehensive reports in seconds, not hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/console" className="bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md font-bold transition-all hover:bg-primary-container active:scale-95 flex items-center gap-2">
              Start Researching
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="bg-surface-container-low text-on-surface-variant border border-outline-variant px-6 py-3 rounded-lg font-label-md text-label-md font-bold transition-all hover:border-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">public</span>
              View Documentation
            </a>
          </div>
        </motion.section>

        {/* Feature Highlights */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-32 w-full max-w-5xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: 'travel_explore', title: 'Intelligent Search', desc: 'Queries multiple sources and identifies the most relevant, authoritative content.' },
              { icon: 'description', title: 'Deep Scraping', desc: 'Extracts full context from target URLs, bypassing fluff and ads.' },
              { icon: 'summarize', title: 'Critical Synthesis', desc: 'Analyzes scraped data to compile a comprehensive, objective report.' }
            ].map((feature, i) => (
              <div key={i} className="bg-surface-container-lowest border border-outline-variant p-8 rounded-xl hover:border-primary transition-colors">
                <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-[24px]">{feature.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">{feature.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>
      </main>
      
      {/* Footer */}
      <footer className="py-8 bg-surface text-center border-t border-outline-variant">
        <p className="text-label-md font-label-md text-secondary">© 2024 NeuroSearch. Built for technical focus.</p>
      </footer>
    </div>
  );
};

