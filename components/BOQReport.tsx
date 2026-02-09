import React from 'react';
import { CalculatedItem, ProjectSettings } from '../types';

interface BOQReportProps {
  settings: ProjectSettings;
  materialItems: CalculatedItem[];
  laborItems: CalculatedItem[];
  totalCost: number;
}

const BOQReport: React.FC<BOQReportProps> = ({ settings, materialItems, laborItems, totalCost }) => {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="bg-white p-8 md:p-12 max-w-5xl mx-auto shadow-lg print:shadow-none print:w-full">
      {/* Header */}
      <div className="border-b-4 border-teal-700 pb-6 mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-teal-800 uppercase tracking-wide">Estimate / BOQ</h1>
          <p className="text-slate-500 mt-1">Residential House Construction</p>
        </div>
        <div className="text-right">
          <h2 className="text-xl font-bold text-slate-900">Nambor Construction</h2>
          <p className="text-sm text-slate-600">Service Provider: Nambor Industries</p>
          <p className="text-sm text-slate-600 mt-2">Prepared By: <span className="font-semibold text-slate-900">Padma Luchan Gogoi</span></p>
          <p className="text-sm text-slate-500 mt-1">Date: {currentDate}</p>
        </div>
      </div>

      {/* Project Summary */}
      <div className="bg-slate-50 p-6 rounded-lg mb-8 border border-slate-200">
        <h3 className="text-sm uppercase tracking-wider text-slate-500 font-bold mb-4">Project Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-400 uppercase">Built-Up Area</p>
            <p className="text-lg font-bold text-slate-800">{settings.builtUpArea} Sq. Ft.</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase">Specification Tier</p>
            <p className="text-lg font-bold text-teal-700">{settings.qualityTier}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase">Est. Cost / Sq. Ft.</p>
            <p className="text-lg font-bold text-slate-800">₹{(totalCost / settings.builtUpArea).toFixed(0)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase">Total Estimated Cost</p>
            <p className="text-xl font-bold text-teal-800">₹{totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="text-xs text-slate-500 italic mb-6">
        * Quantities are estimated based on IS Code thumb rules for residential buildings. Actuals may vary based on structural design.
      </div>

      {/* Material Table */}
      <div className="mb-10">
        <h3 className="text-lg font-bold text-teal-800 mb-3 border-l-4 border-teal-600 pl-3">A. Material Cost Estimate</h3>
        <table className="w-full text-left text-sm border-collapse border border-slate-300">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="border border-slate-300 px-3 py-2">Item Description</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Quantity</th>
              <th className="border border-slate-300 px-3 py-2 text-center">Unit</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Rate (₹)</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Amount (₹)</th>
              <th className="border border-slate-300 px-3 py-2 text-right print:hidden">%</th>
            </tr>
          </thead>
          <tbody>
            {materialItems.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="border border-slate-300 px-3 py-2 font-medium">{item.name}</td>
                <td className="border border-slate-300 px-3 py-2 text-right">{item.quantity.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                <td className="border border-slate-300 px-3 py-2 text-center text-xs text-slate-500">{item.unit}</td>
                <td className="border border-slate-300 px-3 py-2 text-right">{item.rate.toLocaleString('en-IN')}</td>
                <td className="border border-slate-300 px-3 py-2 text-right font-bold">₹{item.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                <td className="border border-slate-300 px-3 py-2 text-right text-xs text-slate-400 print:hidden">{item.percentage.toFixed(1)}%</td>
              </tr>
            ))}
            <tr className="bg-slate-100 font-bold">
              <td colSpan={4} className="border border-slate-300 px-3 py-2 text-right">Total Material Cost</td>
              <td className="border border-slate-300 px-3 py-2 text-right text-teal-800">
                ₹{materialItems.reduce((acc, i) => acc + i.amount, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </td>
              <td className="border border-slate-300 print:hidden"></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Labor Table */}
      <div className="mb-10">
        <h3 className="text-lg font-bold text-teal-800 mb-3 border-l-4 border-teal-600 pl-3">B. Labor & Services Estimate</h3>
        <table className="w-full text-left text-sm border-collapse border border-slate-300">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="border border-slate-300 px-3 py-2">Work Description</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Ref. Qty</th>
              <th className="border border-slate-300 px-3 py-2 text-center">Unit</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Rate (₹)</th>
              <th className="border border-slate-300 px-3 py-2 text-right">Amount (₹)</th>
              <th className="border border-slate-300 px-3 py-2 text-right print:hidden">%</th>
            </tr>
          </thead>
          <tbody>
            {laborItems.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="border border-slate-300 px-3 py-2 font-medium">{item.name}</td>
                <td className="border border-slate-300 px-3 py-2 text-right">{item.quantity.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</td>
                <td className="border border-slate-300 px-3 py-2 text-center text-xs text-slate-500">{item.unit}</td>
                <td className="border border-slate-300 px-3 py-2 text-right">{item.rate.toLocaleString('en-IN')}</td>
                <td className="border border-slate-300 px-3 py-2 text-right font-bold">₹{item.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                <td className="border border-slate-300 px-3 py-2 text-right text-xs text-slate-400 print:hidden">{item.percentage.toFixed(1)}%</td>
              </tr>
            ))}
            <tr className="bg-slate-100 font-bold">
              <td colSpan={4} className="border border-slate-300 px-3 py-2 text-right">Total Labor/Service Cost</td>
              <td className="border border-slate-300 px-3 py-2 text-right text-teal-800">
                ₹{laborItems.reduce((acc, i) => acc + i.amount, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </td>
              <td className="border border-slate-300 print:hidden"></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Grand Total */}
      <div className="flex justify-end">
        <div className="bg-teal-900 text-white p-6 rounded-lg w-full md:w-1/3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-teal-200">Material Total</span>
            <span>₹{materialItems.reduce((acc, i) => acc + i.amount, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-teal-700">
            <span className="text-teal-200">Labor Total</span>
            <span>₹{laborItems.reduce((acc, i) => acc + i.amount, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
          <div className="flex justify-between items-center text-xl font-bold">
            <span>Grand Total</span>
            <span>₹{totalCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
          <p className="text-xs text-teal-400 text-right mt-2">* Excluding Taxes (GST as applicable)</p>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-slate-200 flex justify-between text-slate-400 text-xs">
         <p>© {new Date().getFullYear()} Nambor Industries. All rights reserved.</p>
         <p>Generated by Nambor Estimator Tool</p>
      </div>
    </div>
  );
};

export default BOQReport;