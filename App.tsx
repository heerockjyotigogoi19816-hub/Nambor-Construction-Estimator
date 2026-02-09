import React, { useState, useEffect, useMemo } from 'react';
import { ProjectSettings } from './types';
import { MATERIALS_DB, WORK_DB, TIER_MULTIPLIERS } from './constants';
import { calculateMaterialCosts, calculateLaborCosts } from './services/calculations';
import InputSection from './components/InputSection';
import CostTable from './components/CostTable';
import Charts from './components/Charts';
import GanttChart from './components/GanttChart';
import BOQReport from './components/BOQReport';
import AIChat from './components/AIChat';
import { Calculator, PieChart, FileText, Calendar, Printer, Bot } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [activeTab, setActiveTab] = useState<'calc' | 'ai' | 'charts' | 'gantt' | 'report'>('calc');
  const [settings, setSettings] = useState<ProjectSettings>({
    builtUpArea: 1000,
    qualityTier: 'Medium',
  });
  
  // Store custom rates. If a rate is not in this map, it falls back to the default multiplied by tier factor.
  const [customRates, setCustomRates] = useState<Record<string, number>>({});

  // --- Calculations ---
  
  // Update custom rates when tier changes (optional: could just leave them alone, but it's nicer to reset or scale defaults)
  // For this implementation, we will apply the tier multiplier to the *default* rates dynamically unless overridden by user input.
  
  const currentTierMultiplier = TIER_MULTIPLIERS[settings.qualityTier];

  // Helper to get effective rates
  const getEffectiveRates = () => {
    const rates: Record<string, number> = {};
    
    [...MATERIALS_DB, ...WORK_DB].forEach(item => {
        if (customRates[item.id] !== undefined) {
            rates[item.id] = customRates[item.id];
        } else {
            rates[item.id] = item.defaultRate * currentTierMultiplier;
        }
    });
    return rates;
  };

  const effectiveRates = useMemo(() => getEffectiveRates(), [settings.qualityTier, customRates]);

  const { items: materialItems, total: materialTotal } = useMemo(
    () => calculateMaterialCosts(settings.builtUpArea, effectiveRates),
    [settings.builtUpArea, effectiveRates]
  );

  const { items: laborItems, total: laborTotal } = useMemo(
    () => calculateLaborCosts(settings.builtUpArea, effectiveRates),
    [settings.builtUpArea, effectiveRates]
  );

  const grandTotal = materialTotal + laborTotal;

  // --- Handlers ---
  const handleRateChange = (id: string, newRate: number) => {
    setCustomRates(prev => ({ ...prev, [id]: newRate }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleUpdateSettings = (newSettings: ProjectSettings) => {
      setSettings(newSettings);
      // Optionally switch to calculator tab to show results if desired, 
      // but keeping user in chat might be better flow.
      // setActiveTab('calc'); 
  };

  return (
    <div className="min-h-screen pb-12 print:pb-0 print:bg-white">
      {/* Navbar - Hidden on Print */}
      <header className="bg-teal-800 text-white shadow-lg print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-teal-800 font-bold text-xl">N</div>
             <div>
                <h1 className="text-xl font-bold tracking-tight">Nambor Industries</h1>
                <p className="text-xs text-teal-200">Construction Estimator Tool</p>
             </div>
          </div>
          <div className="hidden md:block text-sm opacity-80">
            Prepared by Padma Luchan Gogoi
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pt-6">
        
        {/* Navigation Tabs - Hidden on Print */}
        <div className="flex space-x-1 md:space-x-4 mb-6 overflow-x-auto print:hidden no-scrollbar">
          <TabButton 
            active={activeTab === 'calc'} 
            onClick={() => setActiveTab('calc')} 
            icon={<Calculator size={18} />} 
            label="Calculator" 
          />
          <TabButton 
            active={activeTab === 'ai'} 
            onClick={() => setActiveTab('ai')} 
            icon={<Bot size={18} />} 
            label="AI Estimator" 
            special
          />
          <TabButton 
            active={activeTab === 'charts'} 
            onClick={() => setActiveTab('charts')} 
            icon={<PieChart size={18} />} 
            label="Analysis" 
          />
          <TabButton 
            active={activeTab === 'gantt'} 
            onClick={() => setActiveTab('gantt')} 
            icon={<Calendar size={18} />} 
            label="Timeline" 
          />
          <TabButton 
            active={activeTab === 'report'} 
            onClick={() => setActiveTab('report')} 
            icon={<FileText size={18} />} 
            label="BOQ Report" 
          />
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
            
          {activeTab === 'calc' && (
            <div className="space-y-6">
              <InputSection settings={settings} onSettingsChange={setSettings} />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {/* Summary Cards */}
                 <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl p-6 text-white shadow-lg">
                    <p className="text-teal-100 text-sm font-medium mb-1">Total Estimated Cost</p>
                    <p className="text-3xl font-bold">₹{grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                    <p className="text-xs mt-2 opacity-80">Rate: ₹{(grandTotal/settings.builtUpArea).toFixed(0)}/sq.ft</p>
                 </div>
                 <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium mb-1">Material Cost</p>
                    <p className="text-2xl font-bold text-slate-800">₹{materialTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                    <div className="w-full bg-slate-100 h-2 mt-2 rounded-full overflow-hidden">
                        <div className="bg-teal-500 h-full" style={{ width: `${(materialTotal/grandTotal)*100}%` }}></div>
                    </div>
                 </div>
                 <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium mb-1">Labor Cost</p>
                    <p className="text-2xl font-bold text-slate-800">₹{laborTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                    <div className="w-full bg-slate-100 h-2 mt-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full" style={{ width: `${(laborTotal/grandTotal)*100}%` }}></div>
                    </div>
                 </div>
              </div>

              <CostTable 
                title="A. Material Quantities & Costs" 
                items={materialItems} 
                onRateChange={handleRateChange} 
                colorTheme="teal"
              />
              
              <CostTable 
                title="B. Work & Labor Costs" 
                items={laborItems} 
                onRateChange={handleRateChange} 
                colorTheme="indigo"
              />
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="max-w-4xl mx-auto">
              <AIChat onUpdateSettings={handleUpdateSettings} currentSettings={settings} />
            </div>
          )}

          {activeTab === 'charts' && (
            <Charts materialItems={materialItems} laborItems={laborItems} totalCost={grandTotal} />
          )}

          {activeTab === 'gantt' && (
             <GanttChart />
          )}

          {activeTab === 'report' && (
            <div>
                <div className="flex justify-end mb-4 print:hidden">
                    <button 
                        onClick={handlePrint}
                        className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
                    >
                        <Printer size={18} />
                        <span>Print BOQ</span>
                    </button>
                </div>
                <div className="print:block">
                     <BOQReport 
                        settings={settings} 
                        materialItems={materialItems} 
                        laborItems={laborItems} 
                        totalCost={grandTotal} 
                     />
                </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// UI Helper Component
const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; special?: boolean }> = ({ active, onClick, icon, label, special }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-6 py-3 rounded-t-lg font-medium transition-all duration-200 whitespace-nowrap
      ${active 
        ? 'bg-slate-50 text-teal-700 border-b-2 border-teal-600 shadow-sm' 
        : 'text-slate-500 hover:text-teal-600 hover:bg-slate-100'
      }
      ${special && !active ? 'text-teal-600 bg-teal-50/50' : ''}
      `}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default App;