import React, { useState, useMemo } from 'react';
import { StatsInput } from './components/StatsInput';
import { StatsDisplay } from './components/StatsDisplay';
import { calculateStats, parseInput } from './utils/statistics';

function App() {
  const [input, setInput] = useState('');

  const stats = useMemo(() => {
    const data = parseInput(input);
    return calculateStats(data);
  }, [input]);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Palette Statistics
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Simple, accessible statistical analysis.
          </p>
        </header>

        <main>
          <StatsInput value={input} onChange={setInput} />
          <div aria-live="polite">
             <StatsDisplay stats={stats} />
          </div>
        </main>

        <footer className="mt-16 text-center text-sm text-slate-400">
          <p>Designed with accessibility in mind.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
