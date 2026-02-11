
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const ROICalculator: React.FC = () => {
  const [deadLeads, setDeadLeads] = useState(1000);
  const [avgLeadValue, setAvgLeadValue] = useState(500);
  const [reactivationRate, setReactivationRate] = useState(15);
  const [closingRate, setClosingRate] = useState(20);

  const stats = useMemo(() => {
    const reactivated = (deadLeads * reactivationRate) / 100;
    const closed = (reactivated * closingRate) / 100;
    const recoveredRevenue = closed * avgLeadValue;
    const costOfWaste = deadLeads * avgLeadValue * 0.1; // Estimate 10% intrinsic value lost

    return {
      reactivated: Math.round(reactivated),
      closed: Math.round(closed),
      recoveredRevenue: recoveredRevenue.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      revenueNum: recoveredRevenue,
      costOfWaste: costOfWaste.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      wasteNum: costOfWaste
    };
  }, [deadLeads, avgLeadValue, reactivationRate, closingRate]);

  const chartData = [
    { name: 'Potential Lost Revenue', value: stats.wasteNum, color: '#475569' },
    { name: 'Recovered with Us', value: stats.revenueNum, color: '#3b82f6' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Lead Value Calculator</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          See exactly how much revenue is sitting dormant in your current CRM database.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="glass p-8 rounded-3xl border border-white/10">
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-semibold text-slate-300">Total "Dead" Leads</label>
                <span className="text-blue-400 font-mono font-bold">{deadLeads}</span>
              </div>
              <input 
                type="range" min="100" max="10000" step="100" 
                value={deadLeads} onChange={(e) => setDeadLeads(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-semibold text-slate-300">Avg. Lead Value ($)</label>
                <span className="text-blue-400 font-mono font-bold">${avgLeadValue}</span>
              </div>
              <input 
                type="range" min="50" max="5000" step="50" 
                value={avgLeadValue} onChange={(e) => setAvgLeadValue(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-400">Reactivation %</label>
                  <span className="text-blue-400 font-mono font-bold text-xs">{reactivationRate}%</span>
                </div>
                <input 
                  type="range" min="1" max="50" step="1" 
                  value={reactivationRate} onChange={(e) => setReactivationRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-400">Closing %</label>
                  <span className="text-blue-400 font-mono font-bold text-xs">{closingRate}%</span>
                </div>
                <input 
                  type="range" min="1" max="100" step="1" 
                  value={closingRate} onChange={(e) => setClosingRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
            <div className="text-sm text-slate-400 mb-1">Potential Recovered Revenue</div>
            <div className="text-4xl font-extrabold text-white tracking-tight">{stats.recoveredRevenue}</div>
            <div className="mt-4 flex items-center gap-2 text-xs text-blue-300 bg-blue-500/10 w-fit px-2 py-1 rounded">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              Calculated ROI based on your inputs
            </div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl h-full flex flex-col justify-between">
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2">Visual Breakdown</h3>
            <p className="text-slate-400 text-sm">Comparison of lost opportunity vs. recovered growth.</p>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#0f172a', opacity: 0.5 }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 rounded-xl bg-slate-800/50">
              <div className="text-xs text-slate-500 mb-1">Reactivated Leads</div>
              <div className="text-xl font-bold">{stats.reactivated}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/50">
              <div className="text-xs text-slate-500 mb-1">Booked Appointments</div>
              <div className="text-xl font-bold">{stats.closed}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;
