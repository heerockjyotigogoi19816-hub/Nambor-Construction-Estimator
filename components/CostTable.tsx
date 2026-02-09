import React from 'react';
import { CalculatedItem } from '../types';

interface CostTableProps {
  title: string;
  items: CalculatedItem[];
  onRateChange: (id: string, newRate: number) => void;
  colorTheme?: 'teal' | 'indigo';
}

const CostTable: React.FC<CostTableProps> = ({ title, items, onRateChange, colorTheme = 'teal' }) => {
  const headerClass = colorTheme === 'teal' ? 'bg-teal-700' : 'bg-indigo-700';
  const totalAmount = items.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      <div className={`${headerClass} px-6 py-4 flex justify-between items-center text-white`}>
        <h3 className="font-bold text-lg">{title}</h3>
        <span className="font-mono bg-white/20 px-3 py-1 rounded text-sm">
          Total: ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs uppercase tracking-wider">
              <th className="px-6 py-3 font-bold">Item / Work</th>
              <th className="px-6 py-3 font-bold text-right">Quantity</th>
              <th className="px-6 py-3 font-bold">Unit</th>
              <th className="px-6 py-3 font-bold text-right">Rate (₹)</th>
              <th className="px-6 py-3 font-bold text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-3 font-medium text-slate-800">{item.name}</td>
                <td className="px-6 py-3 text-right text-slate-600 font-mono text-sm">
                  {item.quantity.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-3 text-slate-500 text-sm">{item.unit}</td>
                <td className="px-6 py-3 text-right">
                  <input
                    type="number"
                    value={item.rate}
                    onChange={(e) => onRateChange(item.id, Number(e.target.value))}
                    className="w-24 text-right px-2 py-1 rounded border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm font-mono"
                  />
                </td>
                <td className="px-6 py-3 text-right font-bold text-slate-700 font-mono">
                  ₹{item.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-slate-50">
            <tr>
              <td colSpan={4} className="px-6 py-4 font-bold text-slate-700 text-right uppercase">Sub Total</td>
              <td className="px-6 py-4 font-bold text-slate-900 text-right font-mono text-lg">
                ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default CostTable;