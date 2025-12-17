import React from 'react';

interface StatsInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const StatsInput: React.FC<StatsInputProps> = ({ value, onChange }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <label
        htmlFor="data-input"
        className="block text-sm font-medium text-slate-700 mb-2"
      >
        Enter Numbers
      </label>
      <div className="relative">
        <textarea
          id="data-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., 10, 20, 30, 42..."
          className="w-full h-32 p-4 rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-slate-800 placeholder:text-slate-400"
          aria-describedby="input-hint"
        />
        <p id="input-hint" className="mt-2 text-sm text-slate-500">
          Separate numbers with commas or spaces.
        </p>
      </div>
    </div>
  );
};
