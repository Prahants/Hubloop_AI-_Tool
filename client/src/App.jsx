import React from 'react';
import Summarizer from './components/Summarizer';
import { Box } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen flex flex-col pt-16 pb-20 px-4 sm:px-6 lg:px-8 font-sans selection:bg-purple-500/30">
      <header className="max-w-4xl w-full mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Box className="w-6 h-6 text-zinc-100" />
              <h1 className="text-2xl font-bold tracking-tight text-white">
                Hubloop AI Tool
              </h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
              Distill long texts into concise summaries, isolate key points, and detect tone instantly. Powered by OpenRouter & GPT-4o-mini.
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start w-full">
        <Summarizer />
      </main>
      
      <footer className="mt-16 text-center text-xs text-zinc-500 border-t border-white/5 pt-8 max-w-4xl mx-auto w-full">
        <p>Built with React, Node.js & OpenRouter</p>
      </footer>
    </div>
  );
}

export default App;
