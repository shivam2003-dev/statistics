import React from 'react';
import { calculateStats } from '../utils/statistics';
import { Copy, Check } from 'lucide-react';

interface StatsDisplayProps {
  stats: ReturnType<typeof calculateStats>;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!stats) {
    return (
      <div className="text-center p-12 bg-white rounded-xl border border-slate-100 shadow-sm">
        <div className="text-4xl mb-4">📊</div>
        <h3 className="text-lg font-medium text-slate-900">No Data Yet</h3>
        <p className="text-slate-500 mt-1">Enter some numbers above to see statistics.</p>
      </div>
    );
  }

  const StatCard = ({ label, value, subtext }: { label: string; value: string | number; subtext?: string }) => (
    <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group relative">
      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-1">{label}</h3>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {subtext && <div className="text-xs text-slate-400 mt-1">{subtext}</div>}

      <button
        onClick={() => handleCopy(label, String(value))}
        className="absolute top-4 right-4 p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all"
        aria-label={`Copy ${label}`}
        title="Copy to clipboard"
      >
        {copied === label ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl mx-auto">
      <StatCard label="Mean" value={stats.mean.toFixed(2)} />
      <StatCard label="Median" value={stats.median.toFixed(2)} />
      <StatCard
        label="Mode"
        value={stats.mode.length > 0 ? stats.mode.join(', ') : 'None'}
        subtext={stats.mode.length > 0 ? (stats.mode.length > 1 ? 'Multimodal' : 'Unimodal') : 'All values unique'}
      />
      <StatCard label="Std Dev" value={stats.stdDev.toFixed(2)} />
      <StatCard label="Min" value={stats.min} />
      <StatCard label="Max" value={stats.max} />
      <StatCard label="Range" value={stats.max - stats.min} />
      <StatCard label="Count" value={stats.count} />
    </div>
  );
};
