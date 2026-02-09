import React from 'react';
import { SCHEDULE_TEMPLATE } from '../constants';

const GanttChart: React.FC = () => {
  const totalDays = 180; // Assuming a standard 6 month project
  const weeks = Math.ceil(totalDays / 7);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <h3 className="text-xl font-bold text-slate-800 mb-6">Project Timeline Schedule</h3>
      
      <div className="overflow-x-auto">
        <div className="min-w-[1000px]">
          {/* Header Row */}
          <div className="flex border-b border-slate-200 pb-2 mb-4">
             <div className="w-1/4 font-bold text-slate-700 px-4">Activity</div>
             <div className="w-3/4 flex">
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 1</div>
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 2</div>
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 3</div>
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 4</div>
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 5</div>
                <div className="flex-1 text-xs text-slate-500 border-l px-1">Month 6</div>
             </div>
          </div>

          {/* Timeline Rows */}
          <div className="space-y-3 relative">
             {/* Grid Lines for Months */}
             <div className="absolute inset-0 flex w-3/4 left-[25%] pointer-events-none h-full">
                <div className="flex-1 border-l border-slate-100 h-full"></div>
                <div className="flex-1 border-l border-slate-100 h-full"></div>
                <div className="flex-1 border-l border-slate-100 h-full"></div>
                <div className="flex-1 border-l border-slate-100 h-full"></div>
                <div className="flex-1 border-l border-slate-100 h-full"></div>
                <div className="flex-1 border-l border-slate-100 h-full"></div>
             </div>

            {SCHEDULE_TEMPLATE.map((item) => {
              // Calculate width and margin based on totalDays
              const leftPercent = (item.startDay / totalDays) * 100;
              const widthPercent = (item.duration / totalDays) * 100;
              
              return (
                <div key={item.id} className="flex items-center relative z-10 group">
                  <div className="w-1/4 px-4 text-sm font-medium text-slate-700 truncate pr-6">
                    {item.task}
                    <span className="block text-xs text-slate-400 font-normal">
                        Day {item.startDay} - {item.startDay + item.duration} ({item.duration} days)
                    </span>
                  </div>
                  <div className="w-3/4 relative h-8 bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full bg-teal-600 rounded-full shadow-sm group-hover:bg-teal-500 transition-colors flex items-center justify-center text-[10px] text-white font-bold opacity-90"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                      }}
                    >
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-6 text-sm text-slate-500 italic">
        * Timeline is indicative for a standard 1000 sq.ft residential project. Weather and site conditions may vary duration.
      </div>
    </div>
  );
};

export default GanttChart;