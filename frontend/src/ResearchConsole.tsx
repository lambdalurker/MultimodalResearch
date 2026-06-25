import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

interface ResearchResult {
  search_results?: string;
  scraped_content?: string;
  report?: string;
  feedback?: string;
  error?: string;
}

const LOADING_STATUSES = [
  "Initializing autonomous agents...",
  "Synthesizing research strategy...",
  "Searching the web for relevant sources...",
  "Gathering and scraping document contents...",
  "Analyzing data and extracting key insights...",
  "Performing critical review and fact-checking...",
  "Drafting comprehensive report..."
];

export const ResearchConsole: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [loadingIndex, setLoadingIndex] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSearching) {
      setLoadingIndex(0);
      interval = setInterval(() => {
        setLoadingIndex((prev) => (prev + 1) % LOADING_STATUSES.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isSearching]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isSearching) return;

    setIsSearching(true);
    setResult(null);

    try {
      const response = await fetch('https://multimodalresearch-api.onrender.com/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ topic: topic.trim() })
      });

      if (!response.ok) {
        if (response.status === 429) {
            throw new Error("Rate limit exceeded. Please try again in a minute.");
        }
        throw new Error(`Server Error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error: any) {
      setResult({ error: error.message || "Failed to complete research." });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface text-on-surface">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col h-full w-72 bg-surface-container-low border-r border-outline-variant p-4 gap-2">
        <Link to="/" className="px-4 py-6 block hover:opacity-80 transition-opacity">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]">science</span>
            <span className="text-headline-sm font-headline-sm font-bold text-on-surface">NeuroSearch</span>
          </div>
          <p className="text-label-md font-label-md text-on-surface-variant mt-1 ml-9">AI Research Agent</p>
        </Link>
        
        <nav className="flex-1 flex flex-col gap-1 overflow-y-auto mt-4">
          <div className="text-label-md text-on-surface-variant font-bold uppercase tracking-wider px-4 mb-2">Menu</div>
          <Link to="/" className="text-on-surface-variant flex items-center gap-3 px-4 py-2 hover:bg-surface-container-high rounded-lg transition-all">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
            Back to Home
          </Link>
          <div className="text-primary font-semibold bg-primary/10 border border-primary/20 rounded-lg flex items-center gap-3 px-4 py-2 mt-2">
            <span className="material-symbols-outlined" data-icon="description">description</span>
            Active Session
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* TopNavBar */}
        <header className="flex justify-between items-center w-full px-6 py-3 border-b border-outline-variant bg-surface sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <Link to="/" className="lg:hidden text-on-surface-variant">
              <span className="material-symbols-outlined">menu</span>
            </Link>
            <div className="flex items-center gap-2 text-label-md text-on-surface-variant">
              <span>Workspace</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-on-surface font-semibold">Research Console</span>
            </div>
          </div>
        </header>

        {/* Workspace Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-surface flex flex-col items-center">
          <div className="w-full max-w-4xl px-6 py-12 flex flex-col gap-12">
            
            {/* Search Box (Always visible) */}
            <form onSubmit={handleSearch} className="flex flex-col gap-8 w-full animate-in fade-in duration-700">
               {!isSearching && !result && (
                  <div className="text-center flex flex-col gap-4">
                    <h1 className="text-display-lg font-display-lg text-on-surface">What are you researching?</h1>
                    <p className="text-body-lg font-body-lg text-on-surface-variant max-w-lg mx-auto">
                        Deploy a team of autonomous agents to synthesize complex data, academic papers, and market trends.
                    </p>
                  </div>
               )}

              <div className={`bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm focus-within:border-primary transition-all ${isSearching ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="relative">
                    <span className="absolute left-0 top-3 text-outline material-symbols-outlined">search</span>
                    <input 
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    disabled={isSearching}
                    className="w-full bg-transparent border-none focus:ring-0 text-body-lg font-body-lg min-h-[40px] pl-8 placeholder-outline" 
                    placeholder="E.g., Analyze the impact of Llama 3 on enterprise..." />
                </div>
                
                <div className="flex justify-end items-center mt-4">
                  <button 
                    type="submit" 
                    disabled={isSearching || !topic.trim()}
                    className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md font-bold hover:bg-primary-container active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 flex items-center gap-2"
                  >
                    {isSearching ? (
                        <>
                            <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
                            Running...
                        </>
                    ) : (
                        "Run Research"
                    )}
                  </button>
                </div>
              </div>
            </form>

            {/* Loading State */}
            <AnimatePresence>
              {isSearching && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center gap-6 mt-8"
                >
                  <div className="w-16 h-16 rounded-full bg-surface border-4 border-surface-container flex items-center justify-center agent-pulse relative">
                     <span className="material-symbols-outlined text-primary text-[32px]">science</span>
                  </div>
                  <div className="text-on-surface-variant font-body-lg text-center h-8 relative w-full overflow-hidden flex justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={loadingIndex}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.4 }}
                        className="absolute"
                      >
                        {LOADING_STATUSES[loadingIndex]}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Area */}
            <AnimatePresence>
              {result && !isSearching && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-8 w-full animate-in slide-in-from-bottom-4 duration-700"
                >
                  {result.error ? (
                    <div className="bg-error-container border border-error rounded-xl p-6 shadow-sm">
                      <div className="flex items-center gap-3 text-error mb-2">
                        <span className="material-symbols-outlined text-[24px]">error</span>
                        <h2 className="text-headline-sm font-headline-sm">Research Failed</h2>
                      </div>
                      <p className="text-body-md text-on-error-container">{result.error}</p>
                    </div>
                  ) : (
                    <>
                      <div className="inline-flex items-center self-center px-4 py-2 rounded-full bg-green-50 text-green-700 border border-green-200 gap-2 mb-4">
                        <span className="material-symbols-outlined text-[18px]">check_circle</span>
                        <span className="font-label-md font-bold">Research Complete</span>
                      </div>
                      
                      <div className="flex flex-col gap-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm">
                        <div className="border-b border-outline-variant pb-6">
                            <h2 className="text-display-lg font-display-lg text-on-surface flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary text-[40px]">description</span>
                                Comprehensive Report
                            </h2>
                        </div>
                        <div className="prose max-w-none">
                          <ReactMarkdown>
                            {result.report || "No report generated."}
                          </ReactMarkdown>
                        </div>
                      </div>

                      {result.feedback && (
                        <div className="flex flex-col gap-6 bg-surface-container-low border border-outline-variant rounded-xl p-6 shadow-sm">
                          <h3 className="text-headline-sm font-headline-sm text-on-surface flex items-center gap-2">
                              <span className="material-symbols-outlined text-secondary">rate_review</span>
                              Critic Feedback
                          </h3>
                          <div className="prose prose-sm max-w-none opacity-90">
                            <ReactMarkdown>
                              {result.feedback}
                            </ReactMarkdown>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </main>
    </div>
  );
};

