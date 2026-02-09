import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { CalculatedItem } from '../types';

interface ChartsProps {
  materialItems: CalculatedItem[];
  laborItems: CalculatedItem[];
  totalCost: number;
}

const COLORS = ['#0d9488', '#0f766e', '#115e59', '#134e4a', '#2dd4bf', '#99f6e4', '#ccfbf1', '#6366f1', '#4338ca', '#312e81', '#e0e7ff'];

const Charts: React.FC<ChartsProps> = ({ materialItems, laborItems, totalCost }) => {
  const materialTotal = materialItems.reduce((acc, i) => acc + i.amount, 0);
  const laborTotal = laborItems.reduce((acc, i) => acc + i.amount, 0);

  const pieData = [
    { name: 'Materials', value: materialTotal },
    { name: 'Labor & Services', value: laborTotal },
  ];

  // Combine top expensive items for bar chart
  const barData = [...materialItems, ...laborItems]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10) // Top 10 cost drivers
    .map(item => ({
      name: item.name.split(' ')[0], // Short name
      Amount: item.amount,
    }));

  return (
    <div className="space-y-8">
        
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Cost Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  <Cell fill="#0d9488" />
                  <Cell fill="#4338ca" />
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center text-sm text-slate-600">
            Total Est: <span className="font-bold text-slate-900">₹{totalCost.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Top 10 Cost Drivers</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                <YAxis dataKey="name" type="category" width={80} style={{ fontSize: '12px', fontWeight: 500 }} />
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Cost']} />
                <Bar dataKey="Amount" fill="#0d9488" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;