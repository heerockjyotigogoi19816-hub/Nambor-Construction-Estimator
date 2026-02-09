import React from 'react';
import { ProjectSettings } from '../types';

interface InputSectionProps {
  settings: ProjectSettings;
  onSettingsChange: (newSettings: ProjectSettings) => void;
  className?: string;
}

const InputSection: React.FC<InputSectionProps> = ({ settings, onSettingsChange, className }) => {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 ${className}`}>
      <h2 className="text-xl font-bold text-teal-800 mb-4 flex items-center">
        <span className="bg-teal-100 text-teal-700 p-2 rounded-lg mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M17 21v-8.66a2 2 0 0 0-1.66-1.98l-5-1.02-5 1.02A2 2 0 0 0 3.66 12.34V21"/></svg>
        </span>
        Project Details
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Built-up Area (Sq. Ft.)</label>
          <input
            type="number"
            value={settings.builtUpArea}
            onChange={(e) => onSettingsChange({ ...settings, builtUpArea: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors text-lg font-medium"
            placeholder="e.g. 1000"
          />
          <p className="text-xs text-slate-400 mt-1">Enter total slab area including balconies</p>
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-2">Construction Quality Tier</label>
          <select
            value={settings.qualityTier}
            onChange={(e) => onSettingsChange({ ...settings, qualityTier: e.target.value as any })}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white transition-colors text-lg font-medium"
          >
            <option value="Economical">Economical (Budget Friendly)</option>
            <option value="Medium">Medium (Standard)</option>
            <option value="Luxurious">Luxurious (Premium)</option>
          </select>
          <p className="text-xs text-slate-400 mt-1">Auto-adjusts rates based on market segments</p>
        </div>
      </div>
    </div>
  );
};

export default InputSection;